import { PlaceholderNotice } from '@/components/common/PlaceholderNotice';
import { useSettings } from '@/context/SettingsContext';
import { useSeo } from '@/hooks/useSeo';
import { Link } from 'react-router-dom';

type Kind = 'privacy' | 'terms' | 'help';

const CONTENT: Record<Kind, { title: string; sections: Array<{ h: string; p: string }> }> = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      { h: 'Data yang kami kumpulkan', p: 'Saat Anda mengirim formulir, kami menyimpan nama, email, nomor telepon, properti yang diminati, dan isi pesan. Saat berlangganan newsletter, kami menyimpan alamat email.' },
      { h: 'Penggunaan data', p: 'Data digunakan untuk menindaklanjuti pertanyaan Anda dan mengirim informasi properti bila Anda berlangganan. Data tidak dijual kepada pihak lain.' },
      { h: 'Penyimpanan & keamanan', p: 'Data disimpan di layanan database pihak ketiga dengan akses terbatas hanya untuk admin yang berwenang.' },
      { h: 'Hak Anda', p: 'Anda dapat meminta penghapusan data dengan menghubungi kami melalui halaman Contact.' },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    sections: [
      { h: 'Informasi listing', p: 'Informasi properti disediakan sebagai referensi dan dapat berubah sewaktu-waktu. Pastikan Anda memverifikasi legalitas, harga, dan kondisi properti sebelum bertransaksi.' },
      { h: 'Data DEMO', p: 'Listing yang berlabel DEMO adalah data contoh untuk pengembangan dan bukan properti nyata.' },
      { h: 'Tanggung jawab', p: 'Transaksi dilakukan langsung antara pihak terkait. Ketentuan lengkap akan ditambahkan setelah dikonfirmasi pemilik bisnis.' },
    ],
  },
  help: {
    title: 'Help Center',
    sections: [
      { h: 'Bagaimana cara mencari properti?', p: 'Gunakan kolom pencarian di halaman Home atau buka halaman Properties untuk memfilter berdasarkan jenis, status, dan harga.' },
      { h: 'Bagaimana cara menanyakan properti?', p: 'Buka halaman detail properti lalu klik "Request Information", atau gunakan tombol WhatsApp bila tersedia.' },
      { h: 'Kapan saya akan dihubungi?', p: 'Tim kami menindaklanjuti setiap pesan yang masuk. Waktu respons resmi akan diumumkan setelah dikonfirmasi.' },
    ],
  },
};

export default function LegalPage({ kind }: { kind: Kind }) {
  const { brand_name } = useSettings();
  const c = CONTENT[kind];
  useSeo({ title: c.title, description: `${c.title} ${brand_name}.` });
  return (
    <div className="container-page max-w-3xl py-12 md:py-20">
      <h1 className="heading-serif text-4xl md:text-5xl">{c.title}</h1>
      <div className="mt-5"><PlaceholderNotice /></div>
      <div className="mt-10 space-y-8">
        {c.sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-lg font-semibold">{s.h}</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{s.p}</p>
          </section>
        ))}
      </div>
      <p className="mt-12 text-sm text-muted">
        Masih ada pertanyaan? <Link to="/contact" className="font-medium text-brand hover:underline">Hubungi kami</Link>.
      </p>
    </div>
  );
}
