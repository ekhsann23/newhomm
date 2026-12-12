import type { PricePeriod } from '@/types';
import { t } from '@/i18n';

const idr = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });

export function formatPrice(value: number): string {
  return idr.format(value);
}

/** Versi ringkas untuk card: Rp 2,5 M / Rp 850 jt */
export function formatPriceShort(value: number): string {
  if (value >= 1_000_000_000) return `Rp ${trim(value / 1_000_000_000)} M`;
  if (value >= 1_000_000) return `Rp ${trim(value / 1_000_000)} jt`;
  return formatPrice(value);
}

function trim(n: number) {
  return n.toLocaleString('id-ID', { maximumFractionDigits: 1 });
}

export function periodSuffix(period: PricePeriod): string {
  return t.period[period] ?? '';
}

export function formatArea(m2: number | null | undefined): string {
  return m2 ? `${m2.toLocaleString('id-ID')} m²` : '—';
}
