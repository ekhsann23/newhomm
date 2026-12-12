import { SearchBar } from '@/components/forms/SearchBar';
import { useSettings } from '@/context/SettingsContext';
import { SITE_IMAGES } from '@/config/images';
import { imgUrl } from '@/utils/image';

export function HeroSection() {
  const { hero_headline, hero_subheadline } = useSettings();
  return (
    <section className="relative" aria-labelledby="hero-title">
      <div className="grid lg:min-h-[580px] lg:grid-cols-[44%_56%]">
        {/* Foto: di atas pada mobile, kanan pada desktop dengan sudut kiri-bawah membulat */}
        <div className="relative lg:order-2">
          <img
            src={imgUrl(SITE_IMAGES.hero, 1400)}
            srcSet={`${imgUrl(SITE_IMAGES.hero, 800)} 800w, ${imgUrl(SITE_IMAGES.hero, 1400)} 1400w, ${imgUrl(SITE_IMAGES.hero, 2000)} 2000w`}
            sizes="(min-width: 1024px) 56vw, 100vw"
            alt="Rumah batu klasik beratap runcing"
            width={1200}
            height={1000}
            className="h-60 w-full object-cover grayscale sm:h-80 lg:absolute lg:inset-0 lg:h-full lg:rounded-bl-hero"
          />
        </div>
        {/* Panel teks + search */}
        <div className="relative z-10 bg-surface px-5 pb-12 pt-10 md:px-8 lg:order-1 lg:flex lg:items-center lg:py-16 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-0">
          <div className="w-full animate-fade-up">
            <h1 id="hero-title" className="max-w-md text-[2.4rem] font-bold leading-[1.15] tracking-tight md:text-5xl lg:text-[3.4rem]">
              {hero_headline}
            </h1>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ink/70">{hero_subheadline}</p>
            <SearchBar className="mt-8 w-full sm:max-w-[600px] lg:w-[600px] lg:max-w-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
