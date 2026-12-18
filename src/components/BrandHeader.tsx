import { profile } from '../config/profile.ts';
import logoWhite from '../assets/escale-logo-white.webp';

/** Motif de chevrons inspiré des branches de l'étoile ESCALE. */
function ChevronPattern() {
  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="escale-chevrons" width="44" height="44" patternUnits="userSpaceOnUse">
          <path d="M0 30 L22 14 L44 30" fill="none" stroke="#fff" strokeOpacity="0.05" strokeWidth="1.25" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#escale-chevrons)" />
    </svg>
  );
}

export function BrandHeader() {
  return (
    <header className="relative overflow-hidden bg-escale-deep px-6 pt-9 pb-24 sm:rounded-t-[28px]">
      <ChevronPattern />
      <div
        className="absolute -top-24 -right-20 h-64 w-64 rounded-full border border-escale-gold/20"
        aria-hidden="true"
      />
      <div
        className="absolute -top-14 -right-10 h-44 w-44 rounded-full border border-white/5"
        aria-hidden="true"
      />
      <img
        src={logoWhite}
        alt={`${profile.company.name} — ${profile.company.legalName}`}
        width={410}
        height={156}
        className="relative mx-auto h-auto w-48"
        fetchPriority="high"
      />
      <div className="absolute inset-x-0 bottom-0 h-px bg-linear-to-r from-transparent via-escale-gold/70 to-transparent" />
    </header>
  );
}
