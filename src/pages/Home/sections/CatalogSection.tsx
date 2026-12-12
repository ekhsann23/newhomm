import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/common/SectionHeading';
import { PropertyCard } from '@/components/property/PropertyCard';
import { CarouselControls, CarouselSlide, CarouselTrack, useCarousel } from '@/components/property/PropertyCarousel';
import { ErrorState, SkeletonCard } from '@/components/common/Feedback';
import { Reveal } from '@/components/common/Reveal';
import { useAsync } from '@/hooks/useAsync';
import { useCategories } from '@/hooks/useCategories';
import { useSettings } from '@/context/SettingsContext';
import { listProperties } from '@/services/properties';

export function CatalogSection() {
  const { brand_name } = useSettings();
  const { data, loading, error, reload } = useAsync(() => listProperties({ sort: 'newest' }, 0, 8), []);
  const { nameOf } = useCategories();
  const { ref, prev, next } = useCarousel();
  const items = data?.items ?? [];

  return (
    <section className="section bg-white" aria-labelledby="catalog-title">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            title={<span id="catalog-title">Choose your perfect home {brand_name}</span>}
            description="Jelajahi listing terbaru kami — dari rumah keluarga hingga unit sewa di pusat kota."
            action={items.length > 1 ? <CarouselControls prev={prev} next={next} /> : undefined}
          />
        </Reveal>

        <div className="mt-12">
          {error ? (
            <ErrorState onRetry={reload} />
          ) : loading && !items.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((i) => <SkeletonCard key={i} />)}</div>
          ) : items.length ? (
            <CarouselTrack trackRef={ref} label="Katalog properti terbaru">
              {items.map((p) => (
                <CarouselSlide key={p.id}>
                  <PropertyCard property={p} typeName={nameOf(p.property_type)} />
                </CarouselSlide>
              ))}
            </CarouselTrack>
          ) : (
            <p className="text-sm text-muted">Belum ada properti yang dipublikasikan.</p>
          )}
        </div>

        {items.length > 0 && (
          <div className="mt-10 text-center">
            <Link to="/properties" className="inline-flex min-h-[44px] items-center text-sm font-semibold text-brand hover:underline">
              Lihat semua properti{data ? ` (${data.total})` : ''}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
