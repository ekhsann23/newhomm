import { Link } from 'react-router-dom';
import { Logo } from '@/components/common/Logo';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { useSettings } from '@/context/SettingsContext';
import { SocialLinks } from './SocialLinks';

const COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', to: '/about' },
      { label: 'Properties', to: '/properties' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center', to: '/help' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms & Conditions', to: '/terms' },
    ],
  },
];

export function Footer() {
  const { brand_name, brand_description, footer_note } = useSettings();
  return (
    <footer className="bg-blush">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Logo className="text-2xl" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">{brand_description}</p>
          <SocialLinks className="mt-6" />
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title} className="md:col-span-2">
            <h2 className="text-sm font-semibold">{col.title}</h2>
            <ul className="mt-5 space-y-1">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="inline-flex min-h-[36px] items-center text-sm text-muted transition hover:text-brand">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="md:col-span-3">
          <h2 className="text-sm font-semibold">Stay up to date</h2>
          <p className="mt-5 text-sm text-muted">Dapatkan kabar listing terbaru dari {brand_name}.</p>
          <NewsletterForm className="mt-4" />
        </div>
      </div>
      <div className="border-t border-brand/10">
        <p className="container-page py-6 text-center text-xs text-muted">
          © {new Date().getFullYear()} {brand_name}. {footer_note || 'All rights reserved.'}
          <span className="mx-2" aria-hidden="true">·</span>
          Foto ilustrasi:{' '}
          <a href="https://unsplash.com/?utm_source=newhomm&utm_medium=referral" target="_blank" rel="noopener noreferrer" className="underline hover:text-brand">Unsplash</a>
        </p>
      </div>
    </footer>
  );
}
