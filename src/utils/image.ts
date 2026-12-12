import type { Property } from '@/types';

export const FALLBACK_IMAGE = '/images/placeholders/house-modern.svg';

export function coverImage(p: Pick<Property, 'property_images'>): string {
  const imgs = [...(p.property_images ?? [])].sort((a, b) => a.display_order - b.display_order);
  return imgs[0]?.image_url || FALLBACK_IMAGE;
}

export function sortedImages(p: Pick<Property, 'property_images'>) {
  return [...(p.property_images ?? [])].sort((a, b) => a.display_order - b.display_order);
}
