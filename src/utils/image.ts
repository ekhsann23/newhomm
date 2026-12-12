import type { Property } from '@/types';

export const FALLBACK_IMAGE = '/images/placeholders/house-modern.svg';

/**
 * URL gambar dengan ukuran sesuai kebutuhan.
 * Untuk Unsplash: server Unsplash mengirim versi kecil (WebP/AVIF otomatis via auto=format).
 * URL lain (Supabase Storage, placeholder lokal) dikembalikan apa adanya.
 */
export function imgUrl(url: string, width: number, height?: number): string {
  if (!url.startsWith('https://images.unsplash.com/')) return url;
  const u = new URL(url);
  u.searchParams.set('w', String(width));
  if (height) u.searchParams.set('h', String(height));
  u.searchParams.set('fit', 'crop');
  u.searchParams.set('auto', 'format');
  u.searchParams.set('q', '75');
  return u.toString();
}

/** srcSet 1x/2x untuk layar retina */
export function imgSrcSet(url: string, width: number, height?: number): string | undefined {
  if (!url.startsWith('https://images.unsplash.com/')) return undefined;
  const h2 = height ? height * 2 : undefined;
  return `${imgUrl(url, width, height)} 1x, ${imgUrl(url, width * 2, h2)} 2x`;
}

export function coverImage(p: Pick<Property, 'property_images'>): string {
  const imgs = [...(p.property_images ?? [])].sort((a, b) => a.display_order - b.display_order);
  return imgs[0]?.image_url || FALLBACK_IMAGE;
}

export function sortedImages(p: Pick<Property, 'property_images'>) {
  return [...(p.property_images ?? [])].sort((a, b) => a.display_order - b.display_order);
}
