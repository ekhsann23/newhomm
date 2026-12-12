import { Link, useParams } from 'react-router-dom';
import { Bath, BedDouble, Building2, Check, ChevronRight, Layers, MapPin, Maximize, MessageCircle, Phone, Ruler, Mail } from 'lucide-react';
import { PropertyGallery } from '@/components/property/PropertyGallery';
import { PropertyCard } from '@/components/property/PropertyCard';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { DemoBadge, StatusBadge, Badge } from '@/components/common/Badge';
import { Stars } from '@/components/common/Stars';
import { ErrorState, Spinner } from '@/components/common/Feedback';
import { buttonClass } from '@/components/common/Button';
import { useAsync } from '@/hooks/useAsync';
import { useCategories } from '@/hooks/useCategories';
import { useSeo } from '@/hooks/useSeo';
import { useSettings } from '@/context/SettingsContext';
import { getPropertyBySlug, listProperties } from '@/services/properties';
import { formatArea, formatPrice, periodSuffix } from '@/lib/format';
import { whatsappLink } from '@/lib/whatsapp';
import { coverImage, sortedImages } from '@/utils/image';
import { SITE_URL } from '@/config/site';
import NotFoundPage from '../NotFound/NotFoundPage';

export default function PropertyDetailPage() {
  const { slug = '' } = useParams();
  const { data: p, loading, error, reload } = useAsync(() => getPropertyBySlug(slug), [slug]);
  const related = useAsync(
    () => (p ? listProperties({ type: p.property_type, excludeId: p.id }, 0, 3) : Promise.resolve({ items: [], total: 0 })),
    [p?.id],
  );
  const { nameOf } = useCategories();
  const settings = useSettings();

  useSeo({
    title: p?.title ?? (loading ? undefined : 'Properti tidak ditemukan'),
    description: p?.description ?? undefined,
    image: p ? coverImage(p) : undefined,
    type: 'article',
    noindex: !loading && !p,
    jsonLd: p
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'RealEstateListing',
            name: p.title,
            description: p.description,
            url: `${SITE_URL}/properties/${p.slug}`,
            image: sortedImages(p).map((i) => (i.image_url.startsWith('http') ? i.image_url : `${SITE_URL}${i.image_url}`)),
            datePosted: p.created_at,
            offers: {
              '@type': 'Offer',
              price: p.price,
              priceCurrency: 'IDR',
              availability: p.status === 'available' ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
            },
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
              { '@type': 'ListItem', position: 2, name: 'Properties', item: `${SITE_URL}/properties` },
              { '@type': 'ListItem', position: 3, name: p.title, item: `${SITE_URL}/properties/${p.slug}` },
            ],
          },
        ]
      : undefined,
  });

  if (loading) return <Spinner />;
  if (error) return <div className="container-page py-16"><ErrorState onRetry={reload} /></div>;
  if (!p) return <NotFoundPage message="Properti tidak ditemukan atau belum dipublikasikan." />;

  const typeName = nameOf(p.property_type);
  const pageUrl = `${SITE_URL}/properties/${p.slug}`;
  const wa = whatsappLink(settings.whatsapp_number, `Halo ${settings.brand_name}, saya tertarik dengan properti "${p.title}" (${pageUrl}). Boleh minta info lebih lanjut?`);
  const phone = settings.contact_phone.replace(/[^\d+]/g, '');

  const specs = [
    { icon: Building2, label: 'Jenis', value: typeName },
    { icon: Maximize, label: 'Luas tanah', value: formatArea(p.land_area) },
    { icon: Ruler, label: 'Luas bangunan', value: formatArea(p.building_area) },
    { icon: BedDouble, label: 'Kamar tidur', value: p.bedrooms ?? '—' },
    { icon: Bath, label: 'Kamar mandi', value: p.bathrooms ?? '—' },
    { icon: Layers, label: 'Lantai', value: p.floors ?? '—' },
  ];

  return (
    <article className="container-page py-8 md:py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-1">
          <li><Link to="/" className="hover:text-brand">Home</Link></li>
          <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
          <li><Link to="/properties" className="hover:text-brand">Properties</Link></li>
          <li aria-hidden="true"><ChevronRight className="h-3 w-3" /></li>
          <li aria-current="page" className="truncate text-ink">{p.title}</li>
        </ol>
      </nav>

      <PropertyGallery images={sortedImages(p)} title={p.title} />

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {p.is_demo && <DemoBadge />}
            <StatusBadge status={p.status} />
            <Badge className="bg-surface text-ink/70">{typeName}</Badge>
          </div>
          <h1 className="heading-serif mt-4 text-3xl leading-tight md:text-5xl">{p.title}</h1>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
            {p.location}{p.address ? ` — ${p.address}` : ''}
          </p>
          <div className="mt-5 flex flex-wrap items-end gap-x-6 gap-y-2">
            <p className="text-3xl font-semibold">
              {formatPrice(p.price)}<span className="text-base font-normal text-muted">{periodSuffix(p.price_period)}</span>
            </p>
            <Stars rating={p.rating} size={16} />
          </div>
          {p.is_demo && (
            <p className="mt-4 rounded-md bg-brand-soft px-4 py-3 text-sm text-brand-dark">
              Ini adalah data DEMO untuk keperluan pengembangan. Harga, lokasi, dan spesifikasi bukan data properti nyata.
            </p>
          )}

          <section className="mt-10" aria-labelledby="spec-title">
            <h2 id="spec-title" className="heading-serif text-2xl">Spesifikasi</h2>
            <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-line sm:grid-cols-3">
              {specs.map((s) => (
                <div key={s.label} className="flex items-center gap-3 bg-white p-4">
                  <s.icon className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-muted">{s.label}</dt>
                    <dd className="text-sm font-semibold">{s.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </section>

          {p.description && (
            <section className="mt-10" aria-labelledby="desc-title">
              <h2 id="desc-title" className="heading-serif text-2xl">Deskripsi</h2>
              <p className="mt-4 whitespace-pre-line text-[15px] leading-relaxed text-ink/80">{p.description}</p>
            </section>
          )}

          {p.facilities.length > 0 && (
            <section className="mt-10" aria-labelledby="fac-title">
              <h2 id="fac-title" className="heading-serif text-2xl">Fasilitas</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {p.facilities.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-soft text-brand"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section id="request-info" className="mt-12 rounded-2xl bg-surface p-5 md:p-8" aria-labelledby="req-title">
            <h2 id="req-title" className="heading-serif text-2xl">Request Information</h2>
            <p className="mt-2 text-sm text-muted">Kirim pertanyaan tentang properti ini. Tim kami akan menghubungi Anda.</p>
            <InquiryForm
              className="mt-6"
              idPrefix="detail-inq"
              defaultPropertyId={p.id}
              lockProperty
              defaultMessage={`Saya tertarik dengan ${p.title}. Mohon info lebih lanjut.`}
            />
          </section>
        </div>

        {/* Kartu agen */}
        <aside className="lg:sticky lg:top-28 lg:self-start" aria-labelledby="agent-title">
          <div className="rounded-2xl border border-line p-6 shadow-card">
            <h2 id="agent-title" className="text-base font-semibold">Informasi Agen</h2>
            <p className="mt-1 text-sm text-muted">Tim {settings.brand_name}</p>
            {settings.contact_email && (
              <a href={`mailto:${settings.contact_email}?subject=${encodeURIComponent(`Tanya: ${p.title}`)}`}
                className="mt-3 flex items-center gap-2 text-sm hover:text-brand"><Mail className="h-4 w-4" aria-hidden="true" />{settings.contact_email}</a>
            )}
            <div className="mt-6 flex flex-col gap-3">
              {phone ? (
                <a href={`tel:${phone}`} className={buttonClass('dark', 'md', 'w-full')}><Phone className="h-4 w-4" aria-hidden="true" />Hubungi Agen</a>
              ) : (
                <a href="#request-info" className={buttonClass('dark', 'md', 'w-full')}><Phone className="h-4 w-4" aria-hidden="true" />Hubungi Agen</a>
              )}
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClass('outline', 'md', 'w-full')}>
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp
                </a>
              )}
              <a href="#request-info" className={buttonClass('primary', 'md', 'w-full')}>Request Information</a>
            </div>
            {!phone && !wa && (
              <p className="mt-4 text-xs text-muted">Nomor telepon & WhatsApp belum diatur. Silakan gunakan formulir permintaan informasi.</p>
            )}
          </div>
        </aside>
      </div>

      {related.data && related.data.items.length > 0 && (
        <section className="mt-20" aria-labelledby="related-title">
          <h2 id="related-title" className="heading-serif text-3xl">Related Properties</h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.data.items.map((r) => <PropertyCard key={r.id} property={r} typeName={nameOf(r.property_type)} />)}
          </div>
        </section>
      )}
    </article>
  );
}
