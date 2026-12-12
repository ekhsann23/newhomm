import { InquiryForm } from '@/components/forms/InquiryForm';
import { Reveal } from '@/components/common/Reveal';
import { SITE_IMAGES } from '@/config/images';
import { imgSrcSet, imgUrl } from '@/utils/image';

export function ContactSection() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h2 id="contact-title" className="heading-serif text-3xl md:text-[2.6rem]">Let&apos;s Find Your Perfect Property</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
            Ceritakan kebutuhan Anda — lokasi, anggaran, atau properti yang diminati. Tim kami akan menghubungi Anda kembali.
          </p>
          <InquiryForm className="mt-8 max-w-lg" idPrefix="home-inq" />
        </Reveal>
        <Reveal delay={120} className="hidden md:block">
          <img src={imgUrl(SITE_IMAGES.contact, 640, 768)} srcSet={imgSrcSet(SITE_IMAGES.contact, 640, 768)} alt="Rumah kayu bergaya A-frame di tengah hutan" loading="lazy" decoding="async"
            width={1200} height={900} className="aspect-[4/5] w-full object-cover lg:aspect-[5/6]" />
        </Reveal>
      </div>
    </section>
  );
}
