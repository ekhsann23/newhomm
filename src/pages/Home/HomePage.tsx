import { HeroSection } from './sections/HeroSection';
import { ModernSection } from './sections/ModernSection';
import { FeaturesSection } from './sections/FeaturesSection';
import { TypesSection } from './sections/TypesSection';
import { CatalogSection } from './sections/CatalogSection';
import { ContactSection } from './sections/ContactSection';
import { useSeo } from '@/hooks/useSeo';
import { useSettings } from '@/context/SettingsContext';
import { SITE_URL } from '@/config/site';

export default function HomePage() {
  const { brand_name, brand_description } = useSettings();
  useSeo({
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: brand_name,
        url: SITE_URL,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/properties?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      { '@context': 'https://schema.org', '@type': 'RealEstateAgent', name: brand_name, url: SITE_URL, description: brand_description },
    ],
  });
  return (
    <>
      <HeroSection />
      <ModernSection />
      <FeaturesSection />
      <CatalogSection />
      <TypesSection />
      <ContactSection />
    </>
  );
}
