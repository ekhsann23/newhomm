import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export function Notice({ kind, children }: { kind: 'ok' | 'err'; children: ReactNode }) {
  return (
    <p role={kind === 'err' ? 'alert' : 'status'}
      className={cn('rounded-md px-4 py-3 text-sm', kind === 'ok' ? 'bg-emerald-50 text-emerald-800' : 'bg-brand-soft text-brand-dark')}>
      {children}
    </p>
  );
}
