import { Link } from 'react-router-dom';
import type { CategoryWithCount } from '@/types';
import { t } from '@/i18n';
import { imgSrcSet, imgUrl } from '@/utils/image';

export function CategoryCard({ category: c }: { category: CategoryWithCount }) {
  return (
    <Link to={`/properties?type=${encodeURIComponent(c.slug)}`} className="group relative block overflow-hidden rounded-xl bg-surface">
      <img src={imgUrl(c.image_url || '/images/placeholders/house-modern.svg', 400, 500)} srcSet={c.image_url ? imgSrcSet(c.image_url, 400, 500) : undefined} alt="" loading="lazy" decoding="async"
        width={400} height={500} className="img-zoom aspect-[4/5] w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <h3 className="font-serif text-lg font-semibold text-white">{c.name}</h3>
        {c.count !== null && (
          <p className="mt-0.5 text-xs text-white/80">{c.count} {t.common.listings}</p>
        )}
      </div>
    </Link>
  );
}
