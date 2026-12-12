import { Info } from 'lucide-react';

/** Penanda konten sementara yang harus dikonfirmasi pemilik bisnis. */
export function PlaceholderNotice({ text = 'Konten sementara — perlu dikonfirmasi sebelum dipublikasikan.' }: { text?: string }) {
  return (
    <p className="inline-flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
      <Info className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      {text}
    </p>
  );
}
