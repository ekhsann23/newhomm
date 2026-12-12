import { Link } from 'react-router-dom';
import { useSettings } from '@/context/SettingsContext';
import { cn } from '@/utils/cn';

/** Logo teks "new.Homm" dengan titik coral seperti referensi; memakai logo gambar bila diatur admin. */
export function Logo({ className }: { className?: string }) {
  const { brand_name, logo_url } = useSettings();
  const dot = brand_name.indexOf('.');
  return (
    <Link to="/" className={cn('inline-flex items-center text-xl font-semibold tracking-tight text-ink', className)} aria-label={`${brand_name} — beranda`}>
      {logo_url ? (
        <img src={logo_url} alt={brand_name} className="h-8 w-auto" />
      ) : dot > 0 ? (
        <>
          {brand_name.slice(0, dot)}
          <span className="text-brand">.</span>
          {brand_name.slice(dot + 1)}
        </>
      ) : (
        brand_name
      )}
    </Link>
  );
}
