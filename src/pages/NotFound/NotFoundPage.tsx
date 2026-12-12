import { ButtonLink } from '@/components/common/Button';
import { useSeo } from '@/hooks/useSeo';

export default function NotFoundPage({ message = 'Halaman yang Anda cari tidak tersedia.' }: { message?: string }) {
  useSeo({ title: 'Halaman tidak ditemukan', noindex: true });
  return (
    <section className="container-page flex flex-col items-center py-24 text-center md:py-32">
      <p className="font-serif text-7xl font-semibold text-brand md:text-8xl">404</p>
      <h1 className="heading-serif mt-4 text-2xl md:text-3xl">{message}</h1>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink to="/">Kembali ke Home</ButtonLink>
        <ButtonLink to="/properties" variant="outline">Lihat Properti</ButtonLink>
      </div>
    </section>
  );
}
