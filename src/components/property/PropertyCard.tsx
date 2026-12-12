import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import type { Property } from '@/types';
import { Stars } from '@/components/common/Stars';
import { DemoBadge, StatusBadge, Badge } from '@/components/common/Badge';
import { formatPriceShort, periodSuffix } from '@/lib/format';
import { coverImage, imgSrcSet, imgUrl } from '@/utils/image';
import { t } from '@/i18n';
import { cn } from '@/utils/cn';

export function PropertyCard({ property: p, typeName, className }: { property: Property; typeName?: string; className?: string }) {
  const img = coverImage(p);
  return (
    <article className={cn('group flex flex-col', className)}>
      <Link to={`/properties/${p.slug}`} className="relative block overflow-hidden rounded-xl bg-surface" tabIndex={-1} aria-hidden="true">
        <img src={imgUrl(img, 600, 450)} srcSet={imgSrcSet(img, 600, 450)} alt="" loading="lazy" decoding="async" width={600} height={450}
          className="img-zoom aspect-[4/3] w-full object-cover" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {p.is_demo && <DemoBadge />}
          <StatusBadge status={p.status} />
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold">
            <Link to={`/properties/${p.slug}`} className="hover:text-brand">{p.title}</Link>
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">{p.location}</span>
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-lg font-semibold leading-tight">{formatPriceShort(p.price)}</p>
          {periodSuffix(p.price_period) && <p className="text-xs text-muted">{periodSuffix(p.price_period)}</p>}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Stars rating={p.rating} />
          {typeName && <Badge className="bg-surface text-ink/70">{typeName}</Badge>}
        </div>
        <Link to={`/properties/${p.slug}`} className="text-xs font-semibold text-brand hover:underline">
          {t.common.viewDetails}
        </Link>
      </div>
    </article>
  );
}
