import { AlertCircle, SearchX } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from './Button';
import { t } from '@/i18n';

export function Spinner({ label = t.common.loading }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-sm text-muted" role="status">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-line border-t-brand" aria-hidden="true" />
      {label}
    </div>
  );
}

export function ErrorState({ onRetry, message }: { onRetry?: () => void; message?: string }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl bg-surface px-6 py-12 text-center" role="alert">
      <AlertCircle className="h-8 w-8 text-brand" aria-hidden="true" />
      <p className="text-sm text-muted">{message ?? 'Data gagal dimuat. Periksa koneksi Anda.'}</p>
      {onRetry && <Button variant="outline" size="sm" onClick={onRetry}>{t.common.retry}</Button>}
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl bg-surface px-6 py-14 text-center">
      <SearchX className="h-8 w-8 text-muted" aria-hidden="true" />
      <p className="font-medium">{title}</p>
      {children}
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="aspect-[4/3] rounded-xl bg-surface" />
      <div className="mt-4 h-4 w-2/3 rounded bg-surface" />
      <div className="mt-2 h-3 w-1/2 rounded bg-surface" />
    </div>
  );
}
