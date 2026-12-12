import { useState } from 'react';
import type { PropertyImage } from '@/types';
import { FALLBACK_IMAGE, imgUrl } from '@/utils/image';
import { cn } from '@/utils/cn';

export function PropertyGallery({ images, title }: { images: PropertyImage[]; title: string }) {
  const list = images.length ? images : [{ id: 'fallback', image_url: FALLBACK_IMAGE, alt_text: title } as PropertyImage];
  const [active, setActive] = useState(0);
  const current = list[Math.min(active, list.length - 1)];

  return (
    <div>
      <div className="overflow-hidden rounded-xl bg-surface md:rounded-bl-hero">
        <img src={imgUrl(current.image_url, 1600, 1067)} alt={current.alt_text ?? title} width={1200} height={800}
          className="aspect-[3/2] w-full object-cover" />
      </div>
      {list.length > 1 && (
        <ul className="no-scrollbar mt-3 flex gap-3 overflow-x-auto" aria-label="Pilih foto">
          {list.map((img, i) => (
            <li key={img.id} className="shrink-0">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Foto ${i + 1}`}
                aria-current={i === active}
                className={cn('block overflow-hidden rounded-md ring-2 ring-offset-2 transition', i === active ? 'ring-brand' : 'ring-transparent opacity-70 hover:opacity-100')}
              >
                <img src={imgUrl(img.image_url, 240, 160)} alt="" loading="lazy" width={120} height={80} className="h-16 w-24 object-cover md:h-20 md:w-28" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
