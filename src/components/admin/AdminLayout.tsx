import { Suspense, useState, type ReactNode } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { Building2, ExternalLink, Inbox, LayoutDashboard, LogOut, Menu, Settings, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useSettings } from '@/context/SettingsContext';
import { signOut } from '@/services/auth';
import { cn } from '@/utils/cn';
import { Spinner } from '@/components/common/Feedback';

const NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/properties', label: 'Properti', icon: Building2, end: false },
  { to: '/admin/inquiries', label: 'Inquiry', icon: Inbox, end: false },
  { to: '/admin/settings', label: 'Pengaturan', icon: Settings, end: false },
];

export function AdminLayout() {
  const { session, adminName } = useAuth();
  const { brand_name } = useSettings();
  const [open, setOpen] = useState(false);

  const nav = (
    <nav aria-label="Navigasi admin" className="flex flex-col gap-1">
      {NAV.map((n) => (
        <NavLink
          key={n.to}
          to={n.to}
          end={n.end}
          onClick={() => setOpen(false)}
          className={({ isActive }: { isActive: boolean }) =>
            cn('flex min-h-[44px] items-center gap-3 rounded-md px-3 text-sm font-medium transition',
              isActive ? 'bg-brand-soft text-brand-dark' : 'text-ink/75 hover:bg-surface')}
        >
          <n.icon className="h-4 w-4" aria-hidden="true" />{n.label}
        </NavLink>
      ))}
    </nav>
  );

  const footer = (
    <div className="space-y-2 border-t border-line pt-4 text-sm">
      <p className="truncate px-3 text-xs text-muted" title={session?.user.email}>{adminName || session?.user.email}</p>
      <Link to="/" target="_blank" className="flex min-h-[40px] items-center gap-3 rounded-md px-3 text-ink/75 hover:bg-surface">
        <ExternalLink className="h-4 w-4" aria-hidden="true" />Lihat website
      </Link>
      <button type="button" onClick={() => signOut()} className="flex min-h-[40px] w-full items-center gap-3 rounded-md px-3 text-ink/75 hover:bg-surface hover:text-brand">
        <LogOut className="h-4 w-4" aria-hidden="true" />Keluar
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface lg:flex">
      <aside className="hidden w-60 shrink-0 flex-col justify-between border-r border-line bg-white p-4 lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div>
          <p className="mb-6 px-3 text-lg font-semibold">{brand_name} <span className="text-xs font-normal text-muted">admin</span></p>
          {nav}
        </div>
        {footer}
      </aside>

      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-white px-4 lg:hidden">
        <p className="font-semibold">{brand_name} <span className="text-xs font-normal text-muted">admin</span></p>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={open ? 'Tutup menu' : 'Buka menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md hover:bg-surface">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-14 z-30 flex flex-col justify-between bg-white p-4 lg:hidden">
          {nav}
          {footer}
        </div>
      )}

      <main className="min-w-0 flex-1 p-4 md:p-8">
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
}

export function AdminPageHeader({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold md:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}
