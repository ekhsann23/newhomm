import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { FeaturedCard } from '@/components/property/FeaturedCard';
import { ErrorState, SkeletonCard } from '@/components/common/Feedback';
import { Reveal } from '@/components/common/Reveal';
import { useAsync } from '@/hooks/useAsync';
import { useCategories } from '@/hooks/useCategories';
import { listProperties } from '@/services/properties';
import { t } from '@/i18n';

export function ModernSection() {
  const { data, loading, error, reload } = useAsync(() => listProperties({ featured: true }, 0, 4), []);
  const { nameOf } = useCategories();
  const items = data?.items ?? [];

  return (
    <section className="section container-page" aria-labelledby="modern-title">
      <Reveal>
        <SectionHeading
          title={<span id="modern-title">Modern Building &amp;<br className="hidden sm:block" /> Stylish Interiors</span>}
          description="Temukan hunian dengan desain modern, interior elegan, dan kenyamanan yang sesuai dengan gaya hidup Anda."
          action={
            <Link to="/properties" className="group inline-flex min-h-[44px] items-center gap-2 text-lg font-medium hover:text-brand">
              {t.common.learnMore}<ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          }
        />
      </Reveal>

      <div className="mt-14 grid gap-12 sm:grid-cols-2 sm:gap-8">
        {loading && !items.length && [0, 1].map((i) => <SkeletonCard key={i} />)}
        {error && <div className="sm:col-span-2"><ErrorState onRetry={reload} /></div>}
        {!loading && !error && !items.length && (
          <p className="text-sm text-muted sm:col-span-2">Belum ada properti unggulan. Tandai properti sebagai “featured” di dashboard admin.</p>
        )}
        {items.map((p, i) => (
          <Reveal key={p.id} delay={i * 120}>
            <FeaturedCard property={p} index={i} typeName={nameOf(p.property_type)} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
