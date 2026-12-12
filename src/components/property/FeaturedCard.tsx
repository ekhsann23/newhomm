import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Property } from '@/types';
import { Stars } from '@/components/common/Stars';
import { DemoBadge } from '@/components/common/Badge';
import { formatPriceShort, periodSuffix } from '@/lib/format';
import { coverImage, imgSrcSet, imgUrl } from '@/utils/image';
import { t } from '@/i18n';

/** Card bernomor (01, 02) dengan kotak info menumpuk di kanan-bawah, sesuai referensi. */
export function FeaturedCard({ property: p, index, typeName }: { property: Property; index: number; typeName?: string }) {
  return (
    <article className="group relative">
      <span className="absolute -top-4 right-4 z-10 flex h-14 w-14 items-center justify-center bg-white font-serif text-2xl font-semibold shadow-card md:h-16 md:w-16 md:text-3xl">
        {String(index + 1).padStart(2, '0')}
      </span>
      <Link to={`/properties/${p.slug}`} className="block overflow-hidden bg-surface" aria-label={`${t.common.viewDetails}: ${p.title}`}>
        <img src={imgUrl(coverImage(p), 800, 640)} srcSet={imgSrcSet(coverImage(p), 800, 640)} alt={p.property_images?.[0]?.alt_text ?? p.title} loading="lazy" decoding="async"
          width={800} height={600} className="img-zoom aspect-[4/3] w-full object-cover sm:aspect-[5/4]" />
      </Link>
      <div className="relative -mt-16 ml-auto w-[78%] bg-white p-5 shadow-card sm:w-[62%]">
        {p.is_demo && <div className="mb-2"><DemoBadge /></div>}
        <h3 className="text-base font-semibold">{p.title}</h3>
        <p className="mt-0.5 text-xs text-ink/70">{p.location}{typeName ? ` · ${typeName}` : ''}</p>
        <p className="mt-2 text-sm font-semibold">
          {formatPriceShort(p.price)}<span className="font-normal text-muted">{periodSuffix(p.price_period)}</span>
        </p>
        <div className="mt-3 flex items-center justify-between">
          <Stars rating={p.rating} size={13} />
          <Link to={`/properties/${p.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline">
            {t.common.viewDetails}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
