import { t } from '@/i18n';

export interface NavItem {
  label: string;
  to: string;
  isActive: (pathname: string, hash: string) => boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { label: t.nav.home, to: '/', isActive: (p, h) => p === '/' && h !== '#features' && h !== '#contact' },
  { label: t.nav.services, to: '/about#services', isActive: (p, h) => p === '/about' && h === '#services' },
  { label: t.nav.properties, to: '/properties', isActive: (p) => p.startsWith('/properties') },
  { label: t.nav.features, to: '/#features', isActive: (p, h) => p === '/' && h === '#features' },
  { label: t.nav.about, to: '/about', isActive: (p, h) => p === '/about' && h !== '#services' },
  { label: t.nav.contact, to: '/contact', isActive: (p, h) => p === '/contact' || (p === '/' && h === '#contact') },
];
