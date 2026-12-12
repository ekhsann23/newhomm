import { supabase } from '@/lib/supabase';
import type { Category, CategoryWithCount } from '@/types';
import { DEMO_CATEGORIES } from './demoData';
import { countByType } from './properties';

export async function listCategories(): Promise<Category[]> {
  if (!supabase) return DEMO_CATEGORIES;
  const { data, error } = await supabase.from('categories').select('*').order('display_order');
  if (error) throw error;
  return data as Category[];
}

export async function listCategoriesWithCount(): Promise<CategoryWithCount[]> {
  const cats = await listCategories();
  const counts = await Promise.all(cats.map((c) => countByType(c.slug).catch(() => null)));
  return cats.map((c, i) => ({ ...c, count: counts[i] }));
}
