import type { SiteSettings } from '@/types';

/**
 * Nilai default brand. Semua nilai ini dapat ditimpa dari tabel `website_settings`
 * melalui dashboard admin. Informasi bisnis yang belum diberikan sengaja dikosongkan —
 * komponen hanya menampilkan item kontak / sosial media yang sudah diisi.
 */
export const DEFAULT_SETTINGS: SiteSettings = {
  brand_name: 'new.Homm',
  logo_url: null,
  hero_headline: 'Find Your Dream Home',
  hero_subheadline:
    'Temukan hunian impian Anda dengan pilihan properti terbaik, lokasi strategis, dan informasi yang transparan.',
  brand_description:
    'Platform pencarian dan promosi properti modern untuk membantu Anda menemukan rumah, apartemen, dan properti yang sesuai kebutuhan.',
  whatsapp_number: '',
  contact_email: '',
  contact_phone: '',
  office_address: '',
  social_links: {},
  footer_note: '',
};

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://newhomm.pages.dev').replace(/\/$/, '');

export const PAGE_SIZE = 9;
