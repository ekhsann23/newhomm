import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { SocialLinks } from '@/components/layout/SocialLinks';
import { useSettings } from '@/context/SettingsContext';
import { useSeo } from '@/hooks/useSeo';
import { whatsappLink } from '@/lib/whatsapp';

export default function ContactPage() {
  const s = useSettings();
  useSeo({ title: 'Contact', description: `Hubungi ${s.brand_name} untuk pertanyaan seputar properti, jadwal survei, atau kerja sama listing.` });
  const wa = whatsappLink(s.whatsapp_number, `Halo ${s.brand_name}, saya ingin bertanya tentang properti.`);
  const phone = s.contact_phone.replace(/[^\d+]/g, '');

  const items = [
    s.contact_email && { icon: Mail, label: 'Email', value: s.contact_email, href: `mailto:${s.contact_email}` },
    phone && { icon: Phone, label: 'Telepon', value: s.contact_phone, href: `tel:${phone}` },
    wa && { icon: MessageCircle, label: 'WhatsApp', value: s.whatsapp_number, href: wa, external: true },
    s.office_address && { icon: MapPin, label: 'Alamat', value: s.office_address },
  ].filter(Boolean) as Array<{ icon: typeof Mail; label: string; value: string; href?: string; external?: boolean }>;

  return (
    <div className="container-page py-12 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Contact</p>
          <h1 className="heading-serif mt-3 text-4xl md:text-5xl">Let&apos;s Find Your Perfect Property</h1>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
            Isi formulir di bawah ini. Pesan Anda tersimpan dan akan ditindaklanjuti oleh tim kami.
          </p>
          <InquiryForm className="mt-10 max-w-2xl" idPrefix="contact-inq" />
        </div>

        <aside className="space-y-6 lg:pt-24">
          <div className="rounded-2xl bg-blush p-6 md:p-8">
            <h2 className="text-base font-semibold">Kontak {s.brand_name}</h2>
            {items.length ? (
              <ul className="mt-5 space-y-4">
                {items.map((it) => (
                  <li key={it.label} className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-brand"><it.icon className="h-4 w-4" aria-hidden="true" /></span>
                    <div className="min-w-0">
                      <p className="text-xs text-muted">{it.label}</p>
                      {it.href ? (
                        <a href={it.href} {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="break-words text-sm font-medium hover:text-brand">{it.value}</a>
                      ) : (
                        <p className="text-sm font-medium">{it.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-muted">Detail kontak belum diatur. Silakan gunakan formulir — pesan Anda tetap kami terima.</p>
            )}
            <SocialLinks className="mt-6" />
          </div>
        </aside>
      </div>
    </div>
  );
}
