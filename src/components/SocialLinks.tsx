import type { ReactNode } from 'react';
import { profile, type SocialLinks as SocialLinksConfig } from '../config/profile.ts';

/** Lucide ne fournit plus les logos de marques : tracés au même style (trait 24 px). */
const icons: Record<keyof SocialLinksConfig, ReactNode> = {
  linkedin: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  instagram: (
    <>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </>
  ),
};

const labels: Record<keyof SocialLinksConfig, string> = {
  linkedin: 'LinkedIn',
  facebook: 'Facebook',
  instagram: 'Instagram',
};

export function SocialLinks() {
  const entries = (Object.keys(labels) as (keyof SocialLinksConfig)[])
    .map((key) => [key, profile.social[key]] as const)
    .filter((entry): entry is readonly [keyof SocialLinksConfig, string] => Boolean(entry[1]));

  if (entries.length === 0) return null;

  return (
    <nav aria-label="Réseaux sociaux" className="mt-8 flex justify-center gap-3 px-5">
      {entries.map(([key, url]) => (
        <a
          key={key}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${labels[key]} (nouvel onglet)`}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-escale-line bg-white text-escale-green transition-colors duration-200 hover:border-escale-green hover:bg-escale-green hover:text-white"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {icons[key]}
          </svg>
        </a>
      ))}
    </nav>
  );
}
