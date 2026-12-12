import { useEffect, useState, type FormEvent, type InputHTMLAttributes } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowUp, ImagePlus, Trash2 } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminLayout';
import { Notice } from '@/components/admin/Notice';
import { Button } from '@/components/common/Button';
import { Spinner } from '@/components/common/Feedback';
import { FormField } from '@/components/forms/FormField';
import { useCategories } from '@/hooks/useCategories';
import {
  adminErrorMessage, adminGetProperty, createProperty, deleteImage, updateImage, updateProperty, uploadPropertyImage,
} from '@/services/admin';
import type { PricePeriod, PropertyImage, PropertyInput, PropertyStatus } from '@/types';
import { slugify } from '@/utils/slug';
import { imgUrl } from '@/utils/image';

interface FormState {
  title: string; slug: string; description: string; property_type: string;
  price: string; price_period: PricePeriod; location: string; address: string;
  land_area: string; building_area: string; bedrooms: string; bathrooms: string; floors: string;
  facilities: string; status: PropertyStatus; featured: boolean; is_published: boolean; is_demo: boolean; rating: string;
}

const EMPTY: FormState = {
  title: '', slug: '', description: '', property_type: 'house', price: '', price_period: 'sale', location: '', address: '',
  land_area: '', building_area: '', bedrooms: '', bathrooms: '', floors: '', facilities: '', status: 'available',
  featured: false, is_published: false, is_demo: false, rating: '',
};

const str = (v: number | null | undefined) => (v === null || v === undefined ? '' : String(v));
const num = (v: string) => (v.trim() === '' ? null : Number(v.replace(',', '.')));
const int = (v: string) => (v.trim() === '' ? null : Math.trunc(Number(v)));

function validate(f: FormState): string | null {
  if (f.title.trim().length < 3) return 'Judul minimal 3 karakter.';
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(f.slug)) return 'Slug hanya huruf kecil, angka, dan tanda hubung.';
  if (!f.price.trim() || !Number.isFinite(Number(f.price)) || Number(f.price) < 0) return 'Harga wajib berupa angka ≥ 0 (tanpa titik/koma).';
  if (f.location.trim().length < 2) return 'Lokasi wajib diisi.';
  for (const k of ['land_area', 'building_area', 'bedrooms', 'bathrooms', 'floors', 'rating'] as const) {
    if (f[k].trim() && (!Number.isFinite(Number(f[k].replace(',', '.'))) || Number(f[k].replace(',', '.')) < 0)) return `Nilai ${k} harus angka ≥ 0.`;
  }
  if (f.rating.trim() && Number(f.rating.replace(',', '.')) > 5) return 'Rating maksimal 5.';
  return null;
}

export default function AdminPropertyForm() {
  const { id } = useParams();
  const isNew = !id;
  const navigate = useNavigate();
  const { categories } = useCategories();
  const [f, setF] = useState<FormState>(EMPTY);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [images, setImages] = useState<PropertyImage[]>([]);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState('');
  const location = useLocation();
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    (location.state as { created?: boolean } | null)?.created ? { kind: 'ok', text: 'Properti dibuat. Sekarang unggah foto.' } : null,
  );

  useEffect(() => {
    if (!id) return;
    adminGetProperty(id)
      .then((p) => {
        if (!p) return setMsg({ kind: 'err', text: 'Properti tidak ditemukan.' });
        setF({
          title: p.title, slug: p.slug, description: p.description ?? '', property_type: p.property_type,
          price: String(p.price), price_period: p.price_period, location: p.location, address: p.address ?? '',
          land_area: str(p.land_area), building_area: str(p.building_area), bedrooms: str(p.bedrooms),
          bathrooms: str(p.bathrooms), floors: str(p.floors), facilities: p.facilities.join('\n'), status: p.status,
          featured: p.featured, is_published: p.is_published, is_demo: p.is_demo, rating: str(p.rating),
        });
        setImages([...(p.property_images ?? [])].sort((a, b) => a.display_order - b.display_order));
      })
      .catch((e) => setMsg({ kind: 'err', text: adminErrorMessage(e) }))
      .finally(() => setLoading(false));
  }, [id]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setF((s) => ({ ...s, [k]: v }));
  const onTitle = (v: string) => setF((s) => ({ ...s, title: v, slug: slugTouched ? s.slug : slugify(v) }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const err = validate(f);
    if (err) return setMsg({ kind: 'err', text: err });
    const input: PropertyInput = {
      title: f.title.trim(), slug: f.slug, description: f.description.trim() || null, property_type: f.property_type,
      price: Math.round(Number(f.price)), price_period: f.price_period, location: f.location.trim(), address: f.address.trim() || null,
      land_area: num(f.land_area), building_area: num(f.building_area), bedrooms: int(f.bedrooms), bathrooms: int(f.bathrooms),
      floors: int(f.floors), facilities: f.facilities.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 40),
      status: f.status, featured: f.featured, is_published: f.is_published, is_demo: f.is_demo, rating: num(f.rating),
    };
    setSaving(true);
    setMsg(null);
    try {
      if (isNew) {
        const newId = await createProperty(input);
        navigate(`/admin/properties/${newId}`, { replace: true, state: { created: true } });
      } else {
        await updateProperty(id!, input);
        setMsg({ kind: 'ok', text: 'Perubahan tersimpan.' });
      }
    } catch (e2) {
      setMsg({ kind: 'err', text: adminErrorMessage(e2) });
    } finally {
      setSaving(false);
    }
  }

  async function onFiles(files: FileList | null) {
    if (!files?.length || !id) return;
    setMsg(null);
    let order = images.length ? Math.max(...images.map((i) => i.display_order)) + 1 : 0;
    for (const [n, file] of Array.from(files).entries()) {
      setUploading(`Mengunggah ${n + 1}/${files.length}…`);
      try {
        const img = await uploadPropertyImage(id, file, f.title, order++);
        setImages((list) => [...list, img]);
      } catch (e) {
        setMsg({ kind: 'err', text: `${file.name}: ${adminErrorMessage(e)}` });
      }
    }
    setUploading('');
  }

  async function move(index: number, dir: -1 | 1) {
    const j = index + dir;
    if (j < 0 || j >= images.length) return;
    const next = [...images];
    [next[index], next[j]] = [next[j], next[index]];
    const renumbered = next.map((img, i) => ({ ...img, display_order: i }));
    setImages(renumbered);
    try {
      await Promise.all(renumbered.map((img) => updateImage(img.id, { display_order: img.display_order })));
    } catch (e) {
      setMsg({ kind: 'err', text: adminErrorMessage(e) });
    }
  }

  async function removeImage(img: PropertyImage) {
    if (!window.confirm('Hapus foto ini?')) return;
    try {
      await deleteImage(img);
      setImages((list) => list.filter((i) => i.id !== img.id));
    } catch (e) {
      setMsg({ kind: 'err', text: adminErrorMessage(e) });
    }
  }

  async function saveAlt(img: PropertyImage, alt: string) {
    if ((img.alt_text ?? '') === alt) return;
    try {
      await updateImage(img.id, { alt_text: alt || null });
      setImages((list) => list.map((i) => (i.id === img.id ? { ...i, alt_text: alt } : i)));
    } catch (e) {
      setMsg({ kind: 'err', text: adminErrorMessage(e) });
    }
  }

  if (loading) return <Spinner />;

  const field = (k: keyof FormState, label: string, props: InputHTMLAttributes<HTMLInputElement> = {}) => (
    <FormField id={`pf-${k}`} label={label}>
      <input id={`pf-${k}`} className="input" value={f[k] as string} onChange={(e) => set(k, e.target.value as never)} {...props} />
    </FormField>
  );

  return (
    <>
      <Link to="/admin/properties" className="mb-4 inline-flex min-h-[40px] items-center gap-1 text-sm text-muted hover:text-brand">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />Kembali ke daftar
      </Link>
      <AdminPageHeader title={isNew ? 'Tambah properti' : 'Edit properti'}
        description={isNew ? 'Simpan dulu, lalu foto dapat diunggah.' : f.is_published ? 'Dipublikasikan' : 'Draft (tidak tampil di website)'} />
      {msg && <div className="mb-4"><Notice kind={msg.kind}>{msg.text}</Notice></div>}

      <form noValidate onSubmit={onSubmit} className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-6 rounded-xl bg-white p-5 shadow-card md:p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <FormField id="pf-title" label="Judul *">
              <input id="pf-title" className="input" value={f.title} onChange={(e) => onTitle(e.target.value)} maxLength={150} />
            </FormField>
            <FormField id="pf-slug" label="Slug URL *" hint={`/properties/${f.slug || '…'}`}>
              <input id="pf-slug" className="input" value={f.slug} maxLength={80}
                onChange={(e) => { setSlugTouched(true); set('slug', slugify(e.target.value)); }} />
            </FormField>
            <FormField id="pf-type" label="Kategori *">
              <select id="pf-type" className="input" value={f.property_type} onChange={(e) => set('property_type', e.target.value)}>
                {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
            </FormField>
            <div className="grid grid-cols-[1fr_120px] gap-2">
              {field('price', 'Harga (Rp) *', { inputMode: 'numeric', placeholder: '1500000000' })}
              <FormField id="pf-period" label="Periode">
                <select id="pf-period" className="input" value={f.price_period} onChange={(e) => set('price_period', e.target.value as PricePeriod)}>
                  <option value="sale">Jual</option><option value="month">/bulan</option><option value="year">/tahun</option>
                </select>
              </FormField>
            </div>
            {field('location', 'Lokasi (kota/area) *', { maxLength: 120 })}
            {field('address', 'Alamat')}
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
            {field('land_area', 'LT (m²)', { inputMode: 'decimal' })}
            {field('building_area', 'LB (m²)', { inputMode: 'decimal' })}
            {field('bedrooms', 'K. tidur', { inputMode: 'numeric' })}
            {field('bathrooms', 'K. mandi', { inputMode: 'numeric' })}
            {field('floors', 'Lantai', { inputMode: 'numeric' })}
            {field('rating', 'Rating 0–5', { inputMode: 'decimal' })}
          </div>
          <FormField id="pf-description" label="Deskripsi">
            <textarea id="pf-description" rows={6} className="input" value={f.description} onChange={(e) => set('description', e.target.value)} />
          </FormField>
          <FormField id="pf-facilities" label="Fasilitas" hint="Satu fasilitas per baris.">
            <textarea id="pf-facilities" rows={5} className="input" value={f.facilities} onChange={(e) => set('facilities', e.target.value)} />
          </FormField>
        </div>

        <div className="space-y-6">
          <div className="space-y-4 rounded-xl bg-white p-5 shadow-card">
            <FormField id="pf-status" label="Status listing">
              <select id="pf-status" className="input" value={f.status} onChange={(e) => set('status', e.target.value as PropertyStatus)}>
                <option value="available">Tersedia</option><option value="sold">Terjual</option><option value="rented">Tersewa</option>
              </select>
            </FormField>
            {([
              ['is_published', 'Publikasikan di website'],
              ['featured', 'Featured (tampil di Home)'],
              ['is_demo', 'Data DEMO (beri label)'],
            ] as const).map(([k, label]) => (
              <label key={k} className="flex min-h-[40px] cursor-pointer items-center gap-3 text-sm">
                <input type="checkbox" className="h-4 w-4 accent-brand" checked={f[k]} onChange={(e) => set(k, e.target.checked)} />
                {label}
              </label>
            ))}
            <Button type="submit" className="w-full" disabled={saving}>{saving ? 'Menyimpan…' : isNew ? 'Simpan & lanjut ke foto' : 'Simpan perubahan'}</Button>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-card">
            <h2 className="font-semibold">Foto</h2>
            {isNew ? (
              <p className="mt-2 text-sm text-muted">Simpan properti terlebih dahulu untuk mengunggah foto.</p>
            ) : (
              <>
                <p className="mt-1 text-xs text-muted">Foto pertama menjadi foto utama. Otomatis dikompres ke WebP (maks. 1600 px).</p>
                <label className="mt-4 flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-line px-4 py-3 text-sm hover:border-brand hover:text-brand">
                  <ImagePlus className="h-4 w-4" aria-hidden="true" />{uploading || 'Pilih foto'}
                  <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple className="sr-only" disabled={Boolean(uploading)}
                    onChange={(e) => { onFiles(e.target.files); e.target.value = ''; }} />
                </label>
                <ul className="mt-4 space-y-3">
                  {images.map((img, i) => (
                    <li key={img.id} className="flex gap-3">
                      <img src={imgUrl(img.image_url, 160, 128)} alt="" className="h-16 w-20 shrink-0 rounded object-cover" />
                      <div className="min-w-0 flex-1">
                        <label className="sr-only" htmlFor={`alt-${img.id}`}>Alt text foto {i + 1}</label>
                        <input id={`alt-${img.id}`} defaultValue={img.alt_text ?? ''} placeholder="Alt text" onBlur={(e) => saveAlt(img, e.target.value.trim())}
                          className="h-9 w-full rounded border border-line px-2 text-xs focus:border-brand focus:outline-none" />
                        <div className="mt-1 flex gap-1">
                          <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Naikkan" className="rounded p-1.5 hover:bg-surface disabled:opacity-30"><ArrowUp className="h-3.5 w-3.5" /></button>
                          <button type="button" onClick={() => move(i, 1)} disabled={i === images.length - 1} aria-label="Turunkan" className="rounded p-1.5 hover:bg-surface disabled:opacity-30"><ArrowDown className="h-3.5 w-3.5" /></button>
                          <button type="button" onClick={() => removeImage(img)} aria-label="Hapus foto" className="rounded p-1.5 hover:bg-surface hover:text-brand"><Trash2 className="h-3.5 w-3.5" /></button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </form>
    </>
  );
}
