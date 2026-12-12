import { BackendNotConfiguredError, supabase as client } from '@/lib/supabase';
import { compressToWebp } from '@/utils/imageCompress';
import type {
  AdminStats, Inquiry, InquiryStatus, Property, PropertyImage, PropertyInput, SiteSettings,
} from '@/types';

const BUCKET = 'property-images';

function db() {
  if (!client) throw new BackendNotConfiguredError();
  return client;
}

/** Pesan error yang ramah untuk admin. */
export function adminErrorMessage(e: unknown): string {
  const err = e as { code?: string; message?: string };
  if (err?.code === '23505') return 'Slug sudah dipakai properti lain. Gunakan slug yang berbeda.';
  if (err?.code === '23514') return 'Ada nilai yang tidak memenuhi aturan (cek angka, panjang teks, atau format).';
  if (err?.code === '23502') return 'Ada kolom wajib yang kosong.';
  if (err?.code === '23503') return 'Data terkait tidak ditemukan (cek kategori).';
  if (err?.code === '42501') return 'Akses ditolak. Pastikan akun Anda terdaftar sebagai admin.';
  if (e instanceof BackendNotConfiguredError) return 'Database belum dikonfigurasi.';
  return err?.message || 'Terjadi kesalahan. Coba lagi.';
}

// ---------------------------------------------------------------- statistik
export async function fetchStats(): Promise<AdminStats> {
  const s = db();
  const count = async (table: string, filter?: (q: any) => any) => {
    let q = s.from(table).select('id', { count: 'exact', head: true });
    if (filter) q = filter(q);
    const { count: c, error } = await q;
    if (error) throw error;
    return c ?? 0;
  };
  const [totalProperties, activeListings, sold, rented, totalInquiries, newInquiries] = await Promise.all([
    count('properties'),
    count('properties', (q) => q.eq('status', 'available').eq('is_published', true)),
    count('properties', (q) => q.eq('status', 'sold')),
    count('properties', (q) => q.eq('status', 'rented')),
    count('inquiries'),
    count('inquiries', (q) => q.eq('status', 'new')),
  ]);
  return { totalProperties, activeListings, sold, rented, totalInquiries, newInquiries };
}

// ---------------------------------------------------------------- properti
const SELECT = '*, property_images(id, property_id, image_url, alt_text, display_order)';

export async function adminListProperties(q = ''): Promise<Property[]> {
  let query = db().from('properties').select(SELECT).order('created_at', { ascending: false }).limit(500);
  const term = q.replace(/[,()%*\\:"']/g, ' ').trim();
  if (term) query = query.or(`title.ilike.%${term}%,location.ilike.%${term}%`);
  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as Property[];
}

export async function adminGetProperty(id: string): Promise<Property | null> {
  const { data, error } = await db().from('properties').select(SELECT).eq('id', id).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const p = data as Property;
  return { ...p, price: Number(p.price), facilities: Array.isArray(p.facilities) ? p.facilities : [] };
}

export async function createProperty(input: PropertyInput): Promise<string> {
  const { data, error } = await db().from('properties').insert(input).select('id').single();
  if (error) throw error;
  return data.id as string;
}

export async function updateProperty(id: string, patch: Partial<PropertyInput>): Promise<void> {
  const { error } = await db().from('properties').update(patch).eq('id', id);
  if (error) throw error;
}

export async function deleteProperty(p: Property): Promise<void> {
  const paths = (p.property_images ?? []).map((i) => storagePath(i.image_url)).filter(Boolean) as string[];
  const { error } = await db().from('properties').delete().eq('id', p.id);
  if (error) throw error;
  if (paths.length) await db().storage.from(BUCKET).remove(paths);
}

// ---------------------------------------------------------------- foto
/** Path objek Storage dari URL publik, atau null bila bukan file bucket ini (mis. placeholder). */
export function storagePath(url: string): string | null {
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const i = url.indexOf(marker);
  return i >= 0 ? decodeURIComponent(url.slice(i + marker.length)) : null;
}

async function uploadBlob(path: string, blob: Blob): Promise<string> {
  const s = db();
  const { error } = await s.storage.from(BUCKET).upload(path, blob, {
    contentType: blob.type,
    cacheControl: '31536000',
    upsert: false,
  });
  if (error) throw error;
  return s.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

export async function uploadPropertyImage(propertyId: string, file: File, altText: string, order: number): Promise<PropertyImage> {
  const blob = await compressToWebp(file);
  const ext = blob.type === 'image/webp' ? 'webp' : 'jpg';
  const url = await uploadBlob(`properties/${propertyId}/${crypto.randomUUID()}.${ext}`, blob);
  const { data, error } = await db()
    .from('property_images')
    .insert({ property_id: propertyId, image_url: url, alt_text: altText || null, display_order: order })
    .select('*')
    .single();
  if (error) {
    const path = storagePath(url);
    if (path) await db().storage.from(BUCKET).remove([path]);
    throw error;
  }
  return data as PropertyImage;
}

export async function updateImage(id: string, patch: Partial<Pick<PropertyImage, 'alt_text' | 'display_order'>>): Promise<void> {
  const { error } = await db().from('property_images').update(patch).eq('id', id);
  if (error) throw error;
}

export async function deleteImage(img: PropertyImage): Promise<void> {
  const { error } = await db().from('property_images').delete().eq('id', img.id);
  if (error) throw error;
  const path = storagePath(img.image_url);
  if (path) await db().storage.from(BUCKET).remove([path]);
}

export async function uploadLogo(file: File): Promise<string> {
  const blob = await compressToWebp(file, 600, 0.9);
  const ext = blob.type === 'image/webp' ? 'webp' : 'jpg';
  return uploadBlob(`branding/logo-${Date.now()}.${ext}`, blob);
}

// ---------------------------------------------------------------- inquiry
export async function listInquiries(status?: InquiryStatus | ''): Promise<Inquiry[]> {
  let q = db().from('inquiries').select('*, properties(title, slug)').order('created_at', { ascending: false }).limit(500);
  if (status) q = q.eq('status', status);
  const { data, error } = await q;
  if (error) throw error;
  return (data ?? []) as Inquiry[];
}

export async function updateInquiry(id: string, patch: { status?: InquiryStatus; admin_notes?: string | null }): Promise<void> {
  const { error } = await db().from('inquiries').update(patch).eq('id', id);
  if (error) throw error;
}

export async function deleteInquiry(id: string): Promise<void> {
  const { error } = await db().from('inquiries').delete().eq('id', id);
  if (error) throw error;
}

// ---------------------------------------------------------------- settings
export async function saveSettings(values: Partial<SiteSettings>): Promise<void> {
  const rows = Object.entries(values).map(([setting_key, setting_value]) => ({ setting_key, setting_value }));
  const { error } = await db().from('website_settings').upsert(rows, { onConflict: 'setting_key' });
  if (error) throw error;
}
