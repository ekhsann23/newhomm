import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PropertyFilters } from '@/components/property/PropertyFilters';
import { PropertyCard } from '@/components/property/PropertyCard';
import { Button } from '@/components/common/Button';
import { EmptyState, ErrorState, SkeletonCard } from '@/components/common/Feedback';
import { useCategories } from '@/hooks/useCategories';
import { useSeo } from '@/hooks/useSeo';
import { listProperties } from '@/services/properties';
import { PAGE_SIZE } from '@/config/site';
import type { Property, PropertyFilters as Filters, PropertySort, PropertyStatus } from '@/types';
import { t } from '@/i18n';

const SORTS: PropertySort[] = ['newest', 'price_asc', 'price_desc'];
const STATUSES: PropertyStatus[] = ['available', 'sold', 'rented'];

function parse(sp: URLSearchParams): Filters {
  const num = (k: string) => {
    const v = sp.get(k);
    const n = v ? Number(v) : NaN;
    return Number.isFinite(n) && n >= 0 ? n : undefined;
  };
  const sort = sp.get('sort') as PropertySort;
  const status = sp.get('status') as PropertyStatus;
  return {
    q: sp.get('q') || undefined,
    type: sp.get('type') || undefined,
    status: STATUSES.includes(status) ? status : undefined,
    min: num('min'),
    max: num('max'),
    sort: SORTS.includes(sort) ? sort : 'newest',
  };
}

function serialize(f: Filters): URLSearchParams {
  const sp = new URLSearchParams();
  if (f.q) sp.set('q', f.q);
  if (f.type) sp.set('type', f.type);
  if (f.status) sp.set('status', f.status);
  if (f.min !== undefined) sp.set('min', String(f.min));
  if (f.max !== undefined) sp.set('max', String(f.max));
  if (f.sort && f.sort !== 'newest') sp.set('sort', f.sort);
  return sp;
}

export default function PropertiesPage() {
  const [sp, setSp] = useSearchParams();
  const filters = useMemo(() => parse(sp), [sp]);
  const key = sp.toString();
  const { categories, nameOf } = useCategories();

  const [items, setItems] = useState<Property[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  const typeName = filters.type ? nameOf(filters.type) : '';
  useSeo({
    title: typeName ? `${typeName} — Properti` : 'Semua Properti',
    description: `Jelajahi ${typeName ? typeName.toLowerCase() : 'properti'} dengan filter lokasi, harga, dan status listing.`,
    noindex: Boolean(filters.q || filters.min || filters.max || filters.status),
  });

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(false);
    listProperties(filters, 0, PAGE_SIZE)
      .then((r) => {
        if (!alive) return;
        setItems(r.items);
        setTotal(r.total);
      })
      .catch((e) => {
        console.error('[properties]', e);
        if (alive) setError(true);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, reloadTick]);

  const loadMore = useCallback(async () => {
    setLoadingMore(true);
    try {
      const r = await listProperties(filters, items.length, PAGE_SIZE);
      setItems((prev) => [...prev, ...r.items]);
      setTotal(r.total);
    } catch (e) {
      console.error('[properties:more]', e);
      setError(true);
    } finally {
      setLoadingMore(false);
    }
  }, [filters, items.length]);

  return (
    <div className="container-page py-10 md:py-16">
      <header className="mb-8 md:mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Properties</p>
        <h1 className="heading-serif mt-2 text-3xl md:text-5xl">{typeName || 'Temukan Properti'}</h1>
        <p className="mt-3 text-sm text-muted" aria-live="polite">
          {loading ? t.common.loading : `${total} properti ditemukan`}
        </p>
      </header>

      <PropertyFilters value={filters} categories={categories} onChange={(f) => setSp(serialize(f))} />

      <section className="mt-10" aria-label="Hasil pencarian">
        {error ? (
          <ErrorState onRetry={() => setReloadTick((n) => n + 1)} />
        ) : loading ? (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : items.length === 0 ? (
          <EmptyState title="Tidak ada properti yang cocok">
            <p className="text-sm text-muted">Coba ubah kata kunci atau longgarkan filter.</p>
            <Button variant="outline" size="sm" onClick={() => setSp(new URLSearchParams())}>{t.common.reset}</Button>
          </EmptyState>
        ) : (
          <>
            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => <PropertyCard key={p.id} property={p} typeName={nameOf(p.property_type)} />)}
            </div>
            {items.length < total && (
              <div className="mt-12 flex flex-col items-center gap-2">
                <Button variant="outline" onClick={loadMore} disabled={loadingMore}>
                  {loadingMore ? t.common.loading : t.common.loadMore}
                </Button>
                <p className="text-xs text-muted">Menampilkan {items.length} dari {total}</p>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
