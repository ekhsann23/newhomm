import { useEffect, useState, type FormEvent } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { Category, PropertyFilters as Filters, PropertySort, PropertyStatus } from '@/types';
import { Button } from '@/components/common/Button';
import { t } from '@/i18n';
import { cn } from '@/utils/cn';

interface Props {
  value: Filters;
  categories: Category[];
  onChange: (next: Filters) => void;
}

const SORTS: Array<{ v: PropertySort; label: string }> = [
  { v: 'newest', label: 'Terbaru' },
  { v: 'price_asc', label: 'Harga terendah' },
  { v: 'price_desc', label: 'Harga tertinggi' },
];

const toNum = (s: string) => {
  const n = Number(s.replace(/\D/g, ''));
  return s.trim() && Number.isFinite(n) ? n : undefined;
};
const fmt = (n?: number) => (n === undefined ? '' : n.toLocaleString('id-ID'));

export function PropertyFilters({ value, categories, onChange }: Props) {
  const [q, setQ] = useState(value.q ?? '');
  const [min, setMin] = useState(fmt(value.min));
  const [max, setMax] = useState(fmt(value.max));
  const [open, setOpen] = useState(false);
  const [priceError, setPriceError] = useState('');

  // sinkron bila URL berubah dari luar (mis. klik kategori)
  useEffect(() => setQ(value.q ?? ''), [value.q]);
  useEffect(() => setMin(fmt(value.min)), [value.min]);
  useEffect(() => setMax(fmt(value.max)), [value.max]);

  function apply(e?: FormEvent) {
    e?.preventDefault();
    const mn = toNum(min);
    const mx = toNum(max);
    if (mn !== undefined && mx !== undefined && mn > mx) {
      setPriceError('Harga minimum tidak boleh melebihi harga maksimum.');
      return;
    }
    setPriceError('');
    onChange({ ...value, q: q.trim() || undefined, min: mn, max: mx });
    setOpen(false);
  }

  const activeCount = [value.type, value.status, value.min, value.max].filter((v) => v !== undefined && v !== '').length;

  return (
    <form onSubmit={apply} className="rounded-xl border border-line bg-white p-3 shadow-card md:p-4" role="search" aria-label="Filter properti">
      <div className="flex gap-2">
        <label className="flex flex-1 items-center gap-2 rounded-md bg-surface px-3">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <span className="sr-only">Cari nama atau lokasi</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search.placeholder}
            maxLength={80} className="h-11 w-full bg-transparent text-sm focus:outline-none" />
        </label>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="filter-panel"
          className="relative inline-flex h-11 items-center gap-2 rounded-md border border-line px-3 text-sm md:hidden">
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />Filter
          {activeCount > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[10px] text-white">{activeCount}</span>}
        </button>
        <Button type="submit" className="hidden md:inline-flex">{t.common.search}</Button>
      </div>

      <div id="filter-panel" className={cn('mt-3 gap-3 sm:grid-cols-2 md:mt-4 md:grid md:grid-cols-5', open ? 'grid' : 'hidden')}>
        <label className="text-xs">
          <span className="label">Jenis</span>
          <select className="input cursor-pointer" value={value.type ?? ''} onChange={(e) => onChange({ ...value, type: e.target.value || undefined })}>
            <option value="">{t.search.allTypes}</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <label className="text-xs">
          <span className="label">Status</span>
          <select className="input cursor-pointer" value={value.status ?? ''} onChange={(e) => onChange({ ...value, status: (e.target.value || undefined) as PropertyStatus | undefined })}>
            <option value="">Semua status</option>
            <option value="available">{t.status.available}</option>
            <option value="sold">{t.status.sold}</option>
            <option value="rented">{t.status.rented}</option>
          </select>
        </label>
        <label className="text-xs">
          <span className="label">Harga min (Rp)</span>
          <input className="input" inputMode="numeric" placeholder="0" value={min} onChange={(e) => setMin(e.target.value)} onBlur={() => setMin(fmt(toNum(min)))} />
        </label>
        <label className="text-xs">
          <span className="label">Harga maks (Rp)</span>
          <input className="input" inputMode="numeric" placeholder="Tanpa batas" value={max} onChange={(e) => setMax(e.target.value)} onBlur={() => setMax(fmt(toNum(max)))} />
        </label>
        <label className="text-xs">
          <span className="label">Urutkan</span>
          <select className="input cursor-pointer" value={value.sort ?? 'newest'} onChange={(e) => onChange({ ...value, sort: e.target.value as PropertySort })}>
            {SORTS.map((s) => <option key={s.v} value={s.v}>{s.label}</option>)}
          </select>
        </label>
        {priceError && <p className="text-xs text-brand sm:col-span-2 md:col-span-5" role="alert">{priceError}</p>}
        <div className="flex gap-2 sm:col-span-2 md:hidden">
          <Button type="submit" className="flex-1">Terapkan</Button>
        </div>
      </div>

      {activeCount > 0 || value.q ? (
        <div className="mt-3 flex justify-end">
          <button type="button" onClick={() => { setPriceError(''); onChange({ sort: value.sort }); }}
            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-muted hover:text-brand">
            <X className="h-3.5 w-3.5" aria-hidden="true" />{t.common.reset}
          </button>
        </div>
      ) : null}
    </form>
  );
}
