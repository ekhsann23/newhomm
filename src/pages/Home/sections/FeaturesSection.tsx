import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, CalendarCheck, CreditCard, MapPin, Search, ShieldCheck, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { useSettings } from '@/context/SettingsContext';
import { t } from '@/i18n';
import { SITE_IMAGES } from '@/config/images';
import { imgSrcSet, imgUrl } from '@/utils/image';

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
  /** Fitur yang belum diimplementasikan diberi label agar tidak menyesatkan. */
  soon?: boolean;
}

const FEATURES: Feature[] = [
  { icon: MapPin, title: 'Affordable Location', text: 'Saring properti berdasarkan lokasi dan rentang harga sesuai anggaran Anda.' },
  { icon: CreditCard, title: 'Integrated Payments', text: 'Pembayaran terintegrasi direncanakan untuk tahap berikutnya.', soon: true },
  { icon: CalendarCheck, title: 'Check Easier', text: 'Kirim permintaan informasi atau hubungi agen via WhatsApp langsung dari halaman properti.' },
  { icon: BadgeCheck, title: 'Verified Property', text: 'Proses verifikasi listing sedang disiapkan. Selalu cek legalitas sebelum bertransaksi.', soon: true },
  { icon: Search, title: 'Easy Property Search', text: 'Cari berdasarkan nama, lokasi, jenis, status, dan harga dalam satu halaman.' },
  { icon: ShieldCheck, title: 'Trusted Information', text: 'Data listing dikelola langsung oleh tim melalui dashboard dan diperbarui secara berkala.' },
];

export function FeaturesSection() {
  const { brand_name } = useSettings();
  return (
    <section id="features" className="section container-page" aria-labelledby="features-title">
      <Reveal>
        <SectionHeading
          title={<span id="features-title">Explore {brand_name} Features</span>}
          description="Fitur yang membantu Anda menemukan dan menanyakan properti dengan lebih mudah."
          action={
            <Link to="/about#services" className="group inline-flex min-h-[44px] items-center gap-2 text-lg font-medium hover:text-brand">
              {t.common.learnMore}<ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          }
        />
      </Reveal>

      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal className="hidden md:block">
          <img src={imgUrl(SITE_IMAGES.features, 600, 750)} srcSet={imgSrcSet(SITE_IMAGES.features, 600, 750)} alt="Gedung hunian modern berwarna putih" loading="lazy" decoding="async"
            width={900} height={1100} className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]" />
        </Reveal>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1 lg:gap-7">
          {FEATURES.map((f, i) => (
            <Reveal as="li" key={f.title} delay={i * 60} className="flex gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand">
                  <f.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="flex flex-wrap items-center gap-2 text-base font-semibold">
                    {f.title}
                    {f.soon && <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted">Segera</span>}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{f.text}</p>
                </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
