import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { ButtonLink } from '@/components/common/Button';
import { NAV_ITEMS } from './navItems';
import { t } from '@/i18n';
import { cn } from '@/utils/cn';

export function Header() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Tutup menu saat pindah halaman
  useEffect(() => setOpen(false), [pathname, hash]);

  // Kunci scroll body & tutup dengan Escape saat menu mobile terbuka
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
    <header
      className={cn(
        'sticky top-0 z-40 transition-all duration-300',
        open ? 'border-b border-line/70 bg-white' : scrolled ? 'border-b border-line/70 bg-white/90 backdrop-blur-md' : 'bg-white/0',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Logo />

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = item.isActive(pathname, hash);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative py-2 text-[13px] font-medium transition-colors hover:text-brand',
                      active ? 'text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded after:bg-brand' : 'text-ink/70',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink to="/properties" size="sm" className="hidden sm:inline-flex">
            {t.nav.getStarted}
          </ButtonLink>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
    </header>

    {/* Mobile navigation — sengaja DI LUAR <header>: backdrop-filter pada header membuat
        elemen `fixed` di dalamnya terkunci ke kotak header (bug menu transparan). */}
    <div
        id="mobile-nav"
        className={cn(
          'fixed inset-0 z-30 overflow-y-auto bg-white pt-16 transition-[opacity,visibility] duration-200 md:pt-20 lg:hidden',
          open ? 'visible opacity-100' : 'invisible opacity-0',
        )}
        aria-hidden={!open}
      >
        <nav aria-label="Navigasi mobile" className="container-page flex h-full flex-col py-6">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const active = item.isActive(pathname, hash);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex min-h-[52px] items-center border-b border-line/60 font-serif text-2xl',
                      active ? 'text-brand' : 'text-ink',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ButtonLink to="/properties" size="lg" className="mt-8 w-full">
            {t.nav.getStarted}
          </ButtonLink>
        </nav>
      </div>
    </>
  );
}
