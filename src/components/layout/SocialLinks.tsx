import { Facebook, Instagram, Linkedin, Music2, Twitter, Youtube, type LucideIcon } from 'lucide-react';
import { useSettings } from '@/context/SettingsContext';
import type { SocialLinks as Links } from '@/types';
import { cn } from '@/utils/cn';

const ICONS: Record<keyof Links, { icon: LucideIcon; label: string }> = {
  instagram: { icon: Instagram, label: 'Instagram' },
  facebook: { icon: Facebook, label: 'Facebook' },
  twitter: { icon: Twitter, label: 'X / Twitter' },
  youtube: { icon: Youtube, label: 'YouTube' },
  tiktok: { icon: Music2, label: 'TikTok' },
  linkedin: { icon: Linkedin, label: 'LinkedIn' },
};

/** Hanya menampilkan akun sosial media yang sudah diisi admin (tidak ada link kosong). */
export function SocialLinks({ className }: { className?: string }) {
  const { social_links } = useSettings();
  const entries = (Object.keys(ICONS) as Array<keyof Links>).filter((k) => social_links?.[k]);
  if (!entries.length) return null;
  return (
    <ul className={cn('flex items-center gap-3', className)}>
      {entries.map((k) => {
        const { icon: Icon, label } = ICONS[k];
        return (
          <li key={k}>
            <a
              href={social_links[k]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
