import { useRef, type ReactNode, type RefObject } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { t } from '@/i18n';

/** Carousel ringan berbasis CSS scroll-snap (tanpa library). */
export function useCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-slide]');
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };
  return { ref, prev: () => scroll(-1), next: () => scroll(1) };
}

export function CarouselControls({ prev, next }: { prev: () => void; next: () => void }) {
  const cls = 'inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white transition hover:bg-brand';
  return (
    <div className="flex gap-3">
      <button type="button" onClick={prev} className={cls} aria-label={t.common.previous}><ChevronLeft className="h-5 w-5" /></button>
      <button type="button" onClick={next} className={cls} aria-label={t.common.next}><ChevronRight className="h-5 w-5" /></button>
    </div>
  );
}

export function CarouselTrack({ trackRef, children, label }: { trackRef: RefObject<HTMLDivElement>; children: ReactNode; label: string }) {
  return (
    <div
      ref={trackRef}
      role="region"
      aria-label={label}
      tabIndex={0}
      className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-2 md:-mx-8 md:scroll-px-8 md:px-8"
    >
      {children}
    </div>
  );
}

export function CarouselSlide({ children }: { children: ReactNode }) {
  return (
    <div data-slide className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-3rem)/3)]">
      {children}
    </div>
  );
}
