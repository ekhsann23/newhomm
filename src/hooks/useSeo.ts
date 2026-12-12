import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_URL } from '@/config/site';
import { useSettings } from '@/context/SettingsContext';
import { SITE_IMAGES } from '@/config/images';
import { imgUrl } from '@/utils/image';

interface SeoOptions {
  title?: string;
  description?: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

function absolute(url: string) {
  return /^https?:\/\//.test(url) ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

/** Mengatur title, meta description, Open Graph, canonical, robots, dan JSON-LD per halaman. */
export function useSeo(opts: SeoOptions) {
  const { brand_name, hero_subheadline } = useSettings();
  const { pathname } = useLocation();
  const jsonLdString = opts.jsonLd ? JSON.stringify(opts.jsonLd) : '';

  useEffect(() => {
    const title = opts.title ? `${opts.title} | ${brand_name}` : `${brand_name} — Find Your Dream Home`;
    const description = (opts.description || hero_subheadline).slice(0, 160);
    const url = `${SITE_URL}${pathname}`;
    const image = absolute(imgUrl(opts.image || SITE_IMAGES.hero, 1200, 630));

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', opts.noindex ? 'noindex, nofollow' : 'index, follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', opts.type ?? 'website');
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:site_name', brand_name);
    setMeta('property', 'og:locale', 'id_ID');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    document.head.querySelectorAll('script[data-seo="jsonld"]').forEach((n) => n.remove());
    if (jsonLdString) {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.dataset.seo = 'jsonld';
      s.textContent = jsonLdString;
      document.head.appendChild(s);
    }
  }, [opts.title, opts.description, opts.image, opts.type, opts.noindex, jsonLdString, brand_name, hero_subheadline, pathname]);
}
