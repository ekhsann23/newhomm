import { Compass, Eye, HeartHandshake, MessageSquareText, Search, Target } from 'lucide-react';
import { PlaceholderNotice } from '@/components/common/PlaceholderNotice';
import { ButtonLink } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { useSettings } from '@/context/SettingsContext';
import { useSeo } from '@/hooks/useSeo';
import { SITE_IMAGES } from '@/config/images';
import { imgSrcSet, imgUrl } from '@/utils/image';

const SERVICES = [
  { icon: Search, title: 'Pencarian properti', text: 'Katalog dengan filter jenis, lokasi, status, dan harga.' },
  { icon: MessageSquareText, title: 'Permintaan informasi', text: 'Formulir inquiry yang langsung diterima tim untuk ditindaklanjuti.' },
  { icon: HeartHandshake, title: 'Pendampingan', text: 'Tim membantu menjawab pertanyaan hingga Anda siap mengambil keputusan.' },
  { icon: Compass, title: 'Promosi listing', text: 'Pemilik dan agen dapat menampilkan properti dengan tampilan yang rapi.' },
];

export default function AboutPage() {
  const { brand_name, brand_description } = useSettings();
  useSeo({ title: 'About Us', description: `Tentang ${brand_name}: ${brand_description}` });

  return (
    <>
      <section className="bg-surface">
        <div className="container-page grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">About Us</p>
            <h1 className="heading-serif mt-3 text-4xl leading-tight md:text-5xl">Membantu Anda menemukan rumah yang tepat.</h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-ink/70">{brand_description}</p>
            <div className="mt-6"><PlaceholderNotice /></div>
          </div>
          <img src={imgUrl(SITE_IMAGES.about, 900, 675)} srcSet={imgSrcSet(SITE_IMAGES.about, 900, 675)} alt="Interior ruang tamu bergaya modern" width={1200} height={900}
            className="aspect-[4/3] w-full object-cover lg:rounded-bl-hero" />
        </div>
      </section>

      <section className="section container-page grid gap-10 md:grid-cols-2">
        <Reveal className="rounded-2xl border border-line p-8">
          <Eye className="h-6 w-6 text-brand" aria-hidden="true" />
          <h2 className="heading-serif mt-4 text-2xl">Visi</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Menjadi platform properti yang memudahkan setiap orang menemukan hunian dengan informasi yang jelas dan transparan.
          </p>
        </Reveal>
        <Reveal delay={100} className="rounded-2xl border border-line p-8">
          <Target className="h-6 w-6 text-brand" aria-hidden="true" />
          <h2 className="heading-serif mt-4 text-2xl">Misi</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-muted">
            <li>Menyajikan listing yang rapi, lengkap, dan mudah dibandingkan.</li>
            <li>Merespons setiap pertanyaan calon pembeli dan penyewa dengan cepat.</li>
            <li>Membantu pemilik dan agen mempromosikan properti secara profesional.</li>
          </ul>
        </Reveal>
      </section>

      <section id="services" className="section bg-blush">
        <div className="container-page">
          <h2 className="heading-serif text-3xl md:text-[2.6rem]">Keunggulan Layanan</h2>
          <p className="mt-3 max-w-xl text-[15px] text-muted">Layanan yang saat ini tersedia di {brand_name}.</p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="rounded-xl bg-white p-6 shadow-card">
                <span className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-soft text-brand"><s.icon className="h-5 w-5" aria-hidden="true" /></span>
                <h3 className="mt-5 text-base font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section container-page">
        <h2 className="heading-serif text-3xl">Informasi Perusahaan</h2>
        <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted">
          <p>Nama badan usaha, alamat kantor, nomor izin, dan legalitas perusahaan belum tersedia.</p>
          <PlaceholderNotice text="Lengkapi informasi perusahaan setelah data resmi dikonfirmasi pemilik bisnis." />
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink to="/properties">Lihat Properti</ButtonLink>
          <ButtonLink to="/contact" variant="outline">Hubungi Kami</ButtonLink>
        </div>
      </section>
    </>
  );
}
