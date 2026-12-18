import { profile } from '../config/profile.ts';
import mark from '../assets/escale-mark.webp';

export function Footer() {
  return (
    <footer className="mt-10 px-6 pb-10 text-center">
      <img src={mark} alt="" width={160} height={160} className="mx-auto h-9 w-9" loading="lazy" />
      <p className="mt-3 text-sm font-bold tracking-[0.28em] text-escale-deep">{profile.company.name}</p>
      <p className="mx-auto mt-1.5 max-w-xs text-xs leading-relaxed text-escale-slate">{profile.company.legalName}</p>
      <div className="mx-auto mt-6 h-px w-10 bg-escale-gold/50" aria-hidden="true" />
      <p className="mt-4 text-[0.7rem] tracking-[0.2em] text-escale-slate/80 uppercase">Carte de visite numérique</p>
    </footer>
  );
}
