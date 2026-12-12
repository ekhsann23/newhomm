import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Mail, MessageCircle, Phone, Trash2 } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminLayout';
import { Notice } from '@/components/admin/Notice';
import { Button } from '@/components/common/Button';
import { ErrorState, Spinner } from '@/components/common/Feedback';
import { useAsync } from '@/hooks/useAsync';
import { adminErrorMessage, deleteInquiry, listInquiries, updateInquiry } from '@/services/admin';
import { whatsappLink } from '@/lib/whatsapp';
import type { Inquiry, InquiryStatus } from '@/types';
import { cn } from '@/utils/cn';

const STATUSES: Array<{ v: InquiryStatus; label: string; cls: string }> = [
  { v: 'new', label: 'New', cls: 'bg-brand-soft text-brand-dark' },
  { v: 'contacted', label: 'Contacted', cls: 'bg-sky-50 text-sky-700' },
  { v: 'follow_up', label: 'Follow Up', cls: 'bg-amber-50 text-amber-700' },
  { v: 'closed', label: 'Closed', cls: 'bg-emerald-50 text-emerald-700' },
];
const statusOf = (v: InquiryStatus) => STATUSES.find((s) => s.v === v)!;

export default function AdminInquiries() {
  const [sp, setSp] = useSearchParams();
  const filter = (sp.get('status') as InquiryStatus | null) ?? '';
  const { data, loading, error, reload } = useAsync(() => listInquiries(filter), [filter]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = data?.find((i) => i.id === selectedId) ?? null;

  return (
    <>
      <AdminPageHeader title="Inquiry" description="Pesan dari formulir website." />
      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Filter status">
        {[{ v: '' as const, label: 'Semua' }, ...STATUSES].map((s) => (
          <button key={s.v} type="button" role="tab" aria-selected={filter === s.v}
            onClick={() => { setSelectedId(null); setSp(s.v ? { status: s.v } : {}); }}
            className={cn('min-h-[36px] rounded-full px-4 text-sm', filter === s.v ? 'bg-ink text-white' : 'bg-white text-ink/75 hover:bg-line')}>
            {s.label}
          </button>
        ))}
      </div>

      {loading && !data ? <Spinner /> : error ? <ErrorState onRetry={reload} message={adminErrorMessage(error)} /> : !data?.length ? (
        <p className="rounded-xl bg-white p-8 text-center text-sm text-muted">Tidak ada inquiry.</p>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_420px]">
          <ul className="space-y-2">
            {data.map((i) => (
              <li key={i.id}>
                <button type="button" onClick={() => setSelectedId(i.id)}
                  className={cn('w-full rounded-xl bg-white p-4 text-left shadow-card transition hover:shadow-soft', selectedId === i.id && 'ring-2 ring-brand')}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium">{i.full_name}</span>
                    <span className={cn('shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold', statusOf(i.status).cls)}>{statusOf(i.status).label}</span>
                  </div>
                  <p className="mt-1 truncate text-xs text-muted">{i.properties?.title ?? 'Pertanyaan umum'} · {new Date(i.created_at).toLocaleString('id-ID')}</p>
                  <p className="mt-1 line-clamp-1 text-sm text-ink/70">{i.message}</p>
                </button>
              </li>
            ))}
          </ul>
          {selected ? (
            <InquiryDetail key={selected.id} inquiry={selected} onChanged={reload} onDeleted={() => { setSelectedId(null); reload(); }} />
          ) : (
            <p className="hidden rounded-xl bg-white p-8 text-center text-sm text-muted lg:block">Pilih inquiry untuk melihat detail.</p>
          )}
        </div>
      )}
    </>
  );
}

function InquiryDetail({ inquiry: i, onChanged, onDeleted }: { inquiry: Inquiry; onChanged: () => void; onDeleted: () => void }) {
  const [status, setStatus] = useState<InquiryStatus>(i.status);
  const [notes, setNotes] = useState(i.admin_notes ?? '');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  useEffect(() => setMsg(null), [i.id]);
  const wa = whatsappLink(i.phone, `Halo ${i.full_name}, terima kasih telah menghubungi kami${i.properties ? ` tentang ${i.properties.title}` : ''}.`);

  async function save() {
    setBusy(true);
    try {
      await updateInquiry(i.id, { status, admin_notes: notes.trim() || null });
      setMsg({ kind: 'ok', text: 'Tersimpan.' });
      onChanged();
    } catch (e) {
      setMsg({ kind: 'err', text: adminErrorMessage(e) });
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!window.confirm(`Hapus inquiry dari ${i.full_name}? Tindakan ini tidak bisa dibatalkan.`)) return;
    setBusy(true);
    try {
      await deleteInquiry(i.id);
      onDeleted();
    } catch (e) {
      setMsg({ kind: 'err', text: adminErrorMessage(e) });
      setBusy(false);
    }
  }

  return (
    <section className="h-fit rounded-xl bg-white p-5 shadow-card lg:sticky lg:top-8" aria-label="Detail inquiry">
      <h2 className="text-lg font-semibold">{i.full_name}</h2>
      <p className="text-xs text-muted">{new Date(i.created_at).toLocaleString('id-ID')}</p>
      <ul className="mt-4 space-y-2 text-sm">
        <li><a href={`mailto:${i.email}`} className="inline-flex items-center gap-2 hover:text-brand"><Mail className="h-4 w-4" aria-hidden="true" />{i.email}</a></li>
        <li><a href={`tel:${i.phone}`} className="inline-flex items-center gap-2 hover:text-brand"><Phone className="h-4 w-4" aria-hidden="true" />{i.phone}</a></li>
        {wa && <li><a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-brand"><MessageCircle className="h-4 w-4" aria-hidden="true" />Balas via WhatsApp</a></li>}
      </ul>
      {i.properties && (
        <p className="mt-3 text-sm">Properti: <Link to={`/properties/${i.properties.slug}`} target="_blank" className="font-medium text-brand hover:underline">{i.properties.title}</Link></p>
      )}
      <p className="mt-4 whitespace-pre-line rounded-md bg-surface p-3 text-sm">{i.message}</p>

      <label htmlFor="inq-status" className="label mt-5">Status</label>
      <select id="inq-status" className="input" value={status} onChange={(e) => setStatus(e.target.value as InquiryStatus)}>
        {STATUSES.map((s) => <option key={s.v} value={s.v}>{s.label}</option>)}
      </select>
      <label htmlFor="inq-notes" className="label mt-4">Catatan admin</label>
      <textarea id="inq-notes" rows={4} className="input" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={2000} />
      {msg && <div className="mt-3"><Notice kind={msg.kind}>{msg.text}</Notice></div>}
      <div className="mt-4 flex gap-2">
        <Button onClick={save} disabled={busy} className="flex-1">Simpan</Button>
        <Button variant="outline" onClick={remove} disabled={busy} aria-label="Hapus inquiry"><Trash2 className="h-4 w-4" /></Button>
      </div>
    </section>
  );
}
