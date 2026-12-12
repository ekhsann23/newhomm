import { useEffect, useMemo, useState } from 'react';
import { listCategories } from '@/services/categories';
import type { Category } from '@/types';

let cache: Promise<Category[]> | null = null;

/** Kategori di-cache per sesi; dipakai untuk menampilkan nama jenis properti. */
export function useCategories() {
  const [cats, setCats] = useState<Category[]>([]);
  useEffect(() => {
    let alive = true;
    cache ??= listCategories().catch((e) => {
      cache = null;
      throw e;
    });
    cache.then((c) => alive && setCats(c)).catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);
  const nameOf = useMemo(() => {
    const map = new Map(cats.map((c) => [c.slug, c.name]));
    return (slug: string) => map.get(slug) ?? slug;
  }, [cats]);
  return { categories: cats, nameOf };
}
