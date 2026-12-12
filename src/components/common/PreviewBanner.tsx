import { isSupabaseConfigured } from '@/lib/supabase';

/** Ditampilkan hanya bila Supabase belum dikonfigurasi, agar data DEMO tidak disangka nyata. */
export function PreviewBanner() {
  if (isSupabaseConfigured) return null;
  return (
    <div className="bg-ink px-4 py-2 text-center text-xs text-white/90">
      Mode pratinjau: database belum terhubung. Semua properti adalah data <strong>DEMO</strong> dan formulir belum menyimpan data.
    </div>
  );
}
