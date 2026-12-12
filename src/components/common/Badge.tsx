import type { ReactNode } from 'react';
import type { PropertyStatus } from '@/types';
import { t } from '@/i18n';
import { cn } from '@/utils/cn';

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide', className)}>
      {children}
    </span>
  );
}

const statusStyle: Record<PropertyStatus, string> = {
  available: 'bg-emerald-50 text-emerald-700',
  sold: 'bg-ink text-white',
  rented: 'bg-amber-50 text-amber-700',
};

export function StatusBadge({ status }: { status: PropertyStatus }) {
  return <Badge className={statusStyle[status]}>{t.status[status]}</Badge>;
}

export function DemoBadge() {
  return (
    <Badge className="bg-brand text-white" >
      <span title="Data contoh, bukan properti nyata">{t.common.demo}</span>
    </Badge>
  );
}
