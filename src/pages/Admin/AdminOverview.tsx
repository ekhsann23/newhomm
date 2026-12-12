import { Link } from 'react-router-dom';
import { Building2, CheckCircle2, Home, Inbox, KeyRound, Mail } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminLayout';
import { ErrorState, Spinner } from '@/components/common/Feedback';
import { useAsync } from '@/hooks/useAsync';
import { fetchStats, listInquiries } from '@/services/admin';

export default function AdminOverview() {
  const stats = useAsync(fetchStats, []);
  const recent = useAsync(() => listInquiries('new'), []);

  const cards = stats.data
    ? [
        { label: 'Total Properties', value: stats.data.totalProperties, icon: Building2, to: '/admin/properties' },
        { label: 'Active Listings', value: stats.data.activeListings, icon: CheckCircle2, to: '/admin/properties' },
        { label: 'Sold Properties', value: stats.data.sold, icon: Home, to: '/admin/properties' },
        { label: 'Rented Properties', value: stats.data.rented, icon: KeyRound, to: '/admin/properties' },
        { label: 'Total Inquiries', value: stats.data.totalInquiries, icon: Inbox, to: '/admin/inquiries' },
        { label: 'New Inquiries', value: stats.data.newInquiries, icon: Mail, to: '/admin/inquiries?status=new' },
      ]
    : [];

  return (
    <>
      <AdminPageHeader title="Overview" description="Ringkasan data website." />
      {stats.loading ? <Spinner /> : stats.error ? <ErrorState onRetry={stats.reload} /> : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {cards.map((c) => (
            <Link key={c.label} to={c.to} className="rounded-xl bg-white p-5 shadow-card transition hover:shadow-soft">
              <c.icon className="h-5 w-5 text-brand" aria-hidden="true" />
              <p className="mt-4 text-3xl font-semibold">{c.value}</p>
              <p className="mt-1 text-xs text-muted">{c.label}</p>
            </Link>
          ))}
        </div>
      )}

      <section className="mt-10 rounded-xl bg-white p-5 shadow-card">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Inquiry baru</h2>
          <Link to="/admin/inquiries" className="text-sm font-medium text-brand hover:underline">Lihat semua</Link>
        </div>
        {recent.loading ? <Spinner /> : recent.error ? <ErrorState onRetry={recent.reload} /> : recent.data?.length ? (
          <ul className="mt-4 divide-y divide-line">
            {recent.data.slice(0, 5).map((i) => (
              <li key={i.id} className="flex flex-col gap-0.5 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
                <span className="font-medium">{i.full_name}</span>
                <span className="truncate text-muted">{i.properties?.title ?? 'Pertanyaan umum'}</span>
                <time className="text-xs text-muted" dateTime={i.created_at}>{new Date(i.created_at).toLocaleString('id-ID')}</time>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-muted">Belum ada inquiry baru.</p>
        )}
      </section>
    </>
  );
}
