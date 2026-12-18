import type { ReactNode } from 'react';
import { ArrowUpRight, Globe, Mail, MapPin, Phone, Smartphone } from 'lucide-react';
import { profile } from '../config/profile.ts';
import { displayUrl, mailtoLink, mapsLink, telLink } from '../utils/contactLinks.ts';

interface InfoRowProps {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}

function InfoRow({ icon, label, children }: InfoRowProps) {
  return (
    <li className="flex gap-4 py-4 first:pt-0 last:pb-0">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-escale-gold/40 text-escale-gold-dark">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[0.7rem] font-semibold tracking-[0.14em] text-escale-slate uppercase">{label}</p>
        <div className="mt-0.5 text-[0.95rem] font-medium break-words text-escale-deep">{children}</div>
      </div>
    </li>
  );
}

const linkClass =
  'underline decoration-escale-gold/0 underline-offset-4 transition-colors duration-200 hover:text-escale-green hover:decoration-escale-gold/70';

export function BusinessInformation() {
  const { mobile, landline, email } = profile.contact;
  const { street, city, country } = profile.address;
  const iconProps = { size: 16, strokeWidth: 1.9, 'aria-hidden': true } as const;

  return (
    <section aria-labelledby="info-title" className="mx-5 mt-8 rounded-3xl border border-escale-line bg-white p-6">
      <h2 id="info-title" className="flex items-center gap-3 text-sm font-bold tracking-[0.16em] text-escale-deep uppercase">
        <span className="h-4 w-0.5 rounded-full bg-escale-gold" aria-hidden="true" />
        Coordonnées
      </h2>

      <ul className="mt-6 divide-y divide-escale-line">
        <InfoRow icon={<MapPin {...iconProps} />} label="Adresse">
          <address className="not-italic">
            {street}
            <br />
            {city}, {country}
          </address>
          <a
            href={mapsLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-escale-green hover:text-escale-deep"
          >
            Voir sur Google Maps
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        </InfoRow>
        <InfoRow icon={<Smartphone {...iconProps} />} label="Mobile">
          <a href={telLink(mobile)} className={linkClass}>
            {mobile.display}
          </a>
        </InfoRow>
        <InfoRow icon={<Phone {...iconProps} />} label="Fixe">
          <a href={telLink(landline)} className={linkClass}>
            {landline.display}
          </a>
        </InfoRow>
        <InfoRow icon={<Mail {...iconProps} />} label="E-mail">
          <a href={mailtoLink()} className={linkClass}>
            {email}
          </a>
        </InfoRow>
        <InfoRow icon={<Globe {...iconProps} />} label="Site web">
          <a href={profile.company.website} target="_blank" rel="noopener noreferrer" className={linkClass}>
            {displayUrl(profile.company.website)}
            <span className="sr-only"> (nouvel onglet)</span>
          </a>
        </InfoRow>
      </ul>
    </section>
  );
}
