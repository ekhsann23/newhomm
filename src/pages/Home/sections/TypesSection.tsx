import { Home } from 'lucide-react';
import { CategoryCard } from '@/components/property/CategoryCard';
import { ErrorState, SkeletonCard } from '@/components/common/Feedback';
import { Reveal } from '@/components/common/Reveal';
import { useAsync } from '@/hooks/useAsync';
import { listCategoriesWithCount } from '@/services/categories';

export function TypesSection() {
  const { data, loading, error, reload } = useAsync(listCategoriesWithCount, []);
  return (
    <section id="types" className="section bg-surface" aria-labelledby="types-title">
      <div className="container-page">
        <Reveal className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white text-brand shadow-card">
            <Home className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 id="types-title" className="heading-serif text-3xl md:text-[2.6rem]">Choose Your Type</h2>
            <p className="mt-2 text-[15px] text-muted">Pilih jenis properti untuk langsung melihat listing yang sesuai.</p>
          </div>
        </Reveal>

        <div className="no-scrollbar -mx-5 mt-10 flex snap-x gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0">
          {error && <div className="w-full md:col-span-5"><ErrorState onRetry={reload} /></div>}
          {loading && !data && [0, 1, 2, 3, 4].map((i) => <div key={i} className="w-40 shrink-0 md:w-auto"><SkeletonCard /></div>)}
          {data?.map((c, i) => (
            <Reveal key={c.id} delay={i * 70} className="w-40 shrink-0 snap-start sm:w-48 md:w-auto">
              <CategoryCard category={c} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
