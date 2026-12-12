import { Star } from 'lucide-react';

export function Stars({ rating, size = 14 }: { rating: number | null | undefined; size?: number }) {
  if (rating === null || rating === undefined) return null;
  const full = Math.round(rating);
  return (
    <div className="flex items-center gap-1" aria-label={`Rating ${rating} dari 5`} role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={i < full ? 'fill-gold text-gold' : 'fill-line text-line'}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
