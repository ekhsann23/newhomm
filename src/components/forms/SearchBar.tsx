import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useCategories } from '@/hooks/useCategories';
import { t } from '@/i18n';
import { cn } from '@/utils/cn';

/** Search bar hero: nama/lokasi + jenis properti → /properties?q=&type= */
export function SearchBar({ className }: { className?: string }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const { categories: cats } = useCategories();

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set('q', q.trim());
    if (type) params.set('type', type);
    const qs = params.toString();
    navigate(`/properties${qs ? `?${qs}` : ''}`);
  }

  return (
    <form
      role="search"
      onSubmit={onSubmit}
      className={cn('flex flex-col gap-2 rounded-lg bg-white p-2 shadow-soft sm:flex-row sm:items-center sm:gap-0', className)}
    >
      <label className="flex flex-1 items-center gap-3 px-3">
        <Search className="h-4 w-4 shrink-0 text-ink/70" aria-hidden="true" />
        <span className="sr-only">Cari properti</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.search.placeholder}
          maxLength={80}
          className="h-11 w-full bg-transparent text-sm placeholder:text-muted focus:outline-none"
        />
      </label>
      <label className="flex items-center border-t border-line px-3 sm:border-l sm:border-t-0">
        <span className="sr-only">Jenis properti</span>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="h-11 w-full cursor-pointer bg-transparent pr-2 text-sm text-ink/80 focus:outline-none sm:w-40"
        >
          <option value="">{t.search.allTypes}</option>
          {cats.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="h-11 rounded-md bg-brand px-6 text-sm font-medium text-white transition hover:bg-brand-dark">
        {t.common.search}
      </button>
    </form>
  );
}
