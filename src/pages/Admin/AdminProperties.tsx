import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Pencil, Plus, Search, Star, Trash2 } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminLayout';
import { Notice } from '@/components/admin/Notice';
import { ButtonLink } from '@/components/common/Button';
import { DemoBadge, StatusBadge } from '@/components/common/Badge';
import { ErrorState, Spinner } from '@/components/common/Feedback';
import { useAsync } from '@/hooks/useAsync';
import { useCategories } from '@/hooks/useCategories';
import { adminErrorMessage, adminListProperties, deleteProperty, updateProperty } from '@/services/admin';
import { formatPriceShort, periodSuffix } from '@/lib/format';
import { coverImage, imgUrl } from '@/utils/image';
import type { Property } from '@/types';
import { cn } from '@/utils/cn';

export default function AdminProperties() {
  const [q, setQ] = useState('');
  const [term, setTerm] = useState('');
  const { data, loading, error, reload } = useAsync(() => adminListProperties(term), [term]);
  const { nameOf } = useCategories();
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  async function toggle(p: Property, field: 'is_published' | 'featured') {
    setBusy(p.id);
    try {
      await updateProperty(p.id, field === 'featured' ? { featured: !p.featured } : { is_published: !p.is_published });
      reload();
    } catch (e) {
      setMsg({ kind: 'err', text: adminErrorMessage(e) });
    } finally {
      setBusy(null);
    }
  }

  async function remove(p: Property) {
    if (!window.confirm(`Hapus "${p.title}" beserta semua fotonya? Tindakan ini tidak bisa dibatalkan.`)) return;
    setBusy(p.id);
    try {
      await deleteProperty(p);
      setMsg({ kind: 'ok', text: `"${p.title}" dihapus.` });
      reload();
    } catch (e) {
      setMsg({ kind: 'err', text: adminErrorMessage(e) });
    } finally {
      setBusy(null);
    }
  }

  const iconBtn = 'inline-flex h-9 w-9 items-center justify-center rounded-md hover:bg-surface disabled:opacity-40';

  return (
    <>
      <AdminPageHeader
        title="Properti"
        description="Tambah, ubah, publikasikan, dan hapus listing."
        action={<ButtonLink to="/admin/properties/new"><Plus className="h-4 w-4" aria-hidden="true" />Tambah properti</ButtonLink>}
      />
      <form onSubmit={(e) => { e.preventDefault(); setTerm(q); }} className="mb-4 flex max-w-md items-center gap-2 rounded-md border border-line bg-white px-3">
        <Search className="h-4 w-4 text-muted" aria-hidden="true" />
        <label htmlFor="admin-prop-q" className="sr-only">Cari properti</label>
        <input id="admin-prop-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari judul atau lokasi, tekan Enter"
          className="h-11 w-full bg-transparent text-sm focus:outline-none" />
      </form>
      {msg && <div className="mb-4"><Notice kind={msg.kind}>{msg.text}</Notice></div>}

      {loading && !data ? <Spinner /> : error ? <ErrorState onRetry={reload} message={adminErrorMessage(error)} /> : !data?.length ? (
        <p className="rounded-xl bg-white p-8 text-center text-sm text-muted">Belum ada properti.</p>
      ) : (
        <ul className="space-y-3">
          {data.map((p) => (
            <li key={p.id} className={cn('flex flex-col gap-4 rounded-xl bg-white p-4 shadow-card sm:flex-row sm:items-center', busy === p.id && 'opacity-60')}>
              <img src={imgUrl(coverImage(p), 224, 160)} alt="" className="h-20 w-full rounded-md object-cover sm:w-28" loading="lazy" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  {p.is_demo && <DemoBadge />}
                  <StatusBadge status={p.status} />
                  {!p.is_published && <span className="rounded-full bg-ink/10 px-2.5 py-1 text-[11px] font-semibold uppercase">Draft</span>}
                  {p.featured && <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold uppercase text-amber-700">Featured</span>}
                </div>
                <p className="mt-1.5 truncate font-semibold">{p.title}</p>
                <p className="text-xs text-muted">{nameOf(p.property_type)} · {p.location} · {formatPriceShort(Number(p.price))}{periodSuffix(p.price_period)}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button type="button" className={iconBtn} disabled={busy === p.id} onClick={() => toggle(p, 'is_published')}
                  title={p.is_published ? 'Sembunyikan (jadikan draft)' : 'Publikasikan'} aria-label={p.is_published ? 'Sembunyikan' : 'Publikasikan'}>
                  {p.is_published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4 text-muted" />}
                </button>
                <button type="button" className={iconBtn} disabled={busy === p.id} onClick={() => toggle(p, 'featured')}
                  title={p.featured ? 'Hapus dari featured' : 'Jadikan featured'} aria-label="Ubah featured">
                  <Star className={cn('h-4 w-4', p.featured ? 'fill-gold text-gold' : 'text-muted')} />
                </button>
                <Link to={`/admin/properties/${p.id}`} className={iconBtn} title="Edit" aria-label={`Edit ${p.title}`}><Pencil className="h-4 w-4" /></Link>
                <button type="button" className={cn(iconBtn, 'hover:text-brand')} disabled={busy === p.id} onClick={() => remove(p)}
                  title="Hapus" aria-label={`Hapus ${p.title}`}><Trash2 className="h-4 w-4" /></button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
