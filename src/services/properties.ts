import { supabase } from '@/lib/supabase';
import type { Paged, Property, PropertyFilters } from '@/types';
import { DEMO_PROPERTIES } from './demoData';

const SELECT = '*, property_images(id, property_id, image_url, alt_text, display_order)';

/** Hapus karakter yang punya arti khusus di filter PostgREST `or()` */
function sanitizeSearch(q: string) {
  return q.replace(/[,()%*\\:"']/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80);
}

function normalize(p: Property): Property {
  return {
    ...p,
    price: Number(p.price),
    rating: p.rating === null ? null : Number(p.rating),
    land_area: p.land_area === null ? null : Number(p.land_area),
    building_area: p.building_area === null ? null : Number(p.building_area),
    facilities: Array.isArray(p.facilities) ? p.facilities : [],
  };
}

// ---------------------------------------------------------------------------
// Mode pratinjau (tanpa Supabase): filter data DEMO di memori
// ---------------------------------------------------------------------------
function filterDemo(f: PropertyFilters): Property[] {
  const q = f.q ? sanitizeSearch(f.q).toLowerCase() : '';
  let list = DEMO_PROPERTIES.filter((p) => p.is_published)
    .filter((p) => !q || p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q))
    .filter((p) => !f.type || p.property_type === f.type)
    .filter((p) => !f.status || p.status === f.status)
    .filter((p) => f.min === undefined || p.price >= f.min)
    .filter((p) => f.max === undefined || p.price <= f.max)
    .filter((p) => !f.featured || p.featured)
    .filter((p) => !f.excludeId || p.id !== f.excludeId);
  const sort = f.sort ?? 'newest';
  list = [...list].sort((a, b) =>
    sort === 'price_asc' ? a.price - b.price
    : sort === 'price_desc' ? b.price - a.price
    : b.created_at.localeCompare(a.created_at),
  );
  return list;
}

export async function listProperties(f: PropertyFilters, offset = 0, limit = 9): Promise<Paged<Property>> {
  if (!supabase) {
    const all = filterDemo(f);
    return { items: all.slice(offset, offset + limit), total: all.length };
  }

  let query = supabase.from('properties').select(SELECT, { count: 'exact' }).eq('is_published', true);
  const q = f.q ? sanitizeSearch(f.q) : '';
  if (q) query = query.or(`title.ilike.%${q}%,location.ilike.%${q}%`);
  if (f.type) query = query.eq('property_type', f.type);
  if (f.status) query = query.eq('status', f.status);
  if (f.min !== undefined) query = query.gte('price', f.min);
  if (f.max !== undefined) query = query.lte('price', f.max);
  if (f.featured) query = query.eq('featured', true);
  if (f.excludeId) query = query.neq('id', f.excludeId);

  const sort = f.sort ?? 'newest';
  query =
    sort === 'price_asc' ? query.order('price', { ascending: true })
    : sort === 'price_desc' ? query.order('price', { ascending: false })
    : query.order('created_at', { ascending: false });

  const { data, error, count } = await query.range(offset, offset + limit - 1);
  if (error) throw error;
  return { items: (data as Property[]).map(normalize), total: count ?? 0 };
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  if (!supabase) return DEMO_PROPERTIES.find((p) => p.slug === slug && p.is_published) ?? null;
  const { data, error } = await supabase
    .from('properties')
    .select(SELECT)
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle();
  if (error) throw error;
  return data ? normalize(data as Property) : null;
}

/** Daftar ringan untuk dropdown "Interested Property" */
export async function listPropertyOptions(): Promise<Array<Pick<Property, 'id' | 'title'>>> {
  if (!supabase) return DEMO_PROPERTIES.map(({ id, title }) => ({ id, title }));
  const { data, error } = await supabase
    .from('properties')
    .select('id, title')
    .eq('is_published', true)
    .order('title')
    .limit(200);
  if (error) throw error;
  return data ?? [];
}

export async function countByType(slug: string): Promise<number> {
  if (!supabase) return DEMO_PROPERTIES.filter((p) => p.is_published && p.property_type === slug).length;
  const { count, error } = await supabase
    .from('properties')
    .select('id', { count: 'exact', head: true })
    .eq('is_published', true)
    .eq('property_type', slug);
  if (error) throw error;
  return count ?? 0;
}
