import type { ReactNode } from 'react';
import { Globe, Mail, MessageCircle, Phone, Smartphone, UserPlus } from 'lucide-react';
import { profile } from '../config/profile.ts';
import { isIOS, mailtoLink, telLink, vCardLink, whatsappLink } from '../utils/contactLinks.ts';

interface ActionTileProps {
  href: string;
  icon: ReactNode;
  label: string;
  ariaLabel: string;
  external?: boolean;
}

function ActionTile({ href, icon, label, ariaLabel, external }: ActionTileProps) {
  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="group flex min-h-14 items-center gap-3 rounded-2xl border border-escale-line bg-white px-4 py-3 text-[0.95rem] font-semibold text-escale-deep transition-colors duration-200 hover:border-escale-green/40 hover:bg-escale-mist active:bg-escale-mist"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-escale-green/8 text-escale-green transition-colors duration-200 group-hover:bg-escale-green group-hover:text-white">
        {icon}
      </span>
      {label}
    </a>
  );
}

export function ContactActions() {
  const { mobile, landline, email } = profile.contact;
  const iconProps = { size: 18, strokeWidth: 1.9, 'aria-hidden': true } as const;

  return (
    <section aria-label="Actions de contact" className="px-5 pt-8">
      <a
        href={vCardLink()}
        {...(!isIOS() && { download: profile.vCardFileName })}
        aria-label={`Enregistrer ${profile.fullName} dans vos contacts`}
        className="flex min-h-14 w-full items-center justify-center gap-2.5 rounded-2xl bg-escale-green px-5 text-base font-semibold text-white shadow-[0_8px_20px_-10px_rgba(7,91,53,0.7)] transition-colors duration-200 hover:bg-escale-deep active:bg-escale-deep"
      >
        <UserPlus size={20} strokeWidth={2} aria-hidden="true" />
        Enregistrer le contact
      </a>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <ActionTile
          href={telLink(mobile)}
          icon={<Smartphone {...iconProps} />}
          label="Appeler"
          ariaLabel={`Appeler le mobile ${mobile.display}`}
        />
        <ActionTile
          href={whatsappLink()}
          icon={<MessageCircle {...iconProps} />}
          label="WhatsApp"
          ariaLabel="Écrire sur WhatsApp (nouvel onglet)"
          external
        />
        <ActionTile
          href={mailtoLink()}
          icon={<Mail {...iconProps} />}
          label="E-mail"
          ariaLabel={`Envoyer un e-mail à ${email}`}
        />
        <ActionTile
          href={telLink(landline)}
          icon={<Phone {...iconProps} />}
          label="Fixe"
          ariaLabel={`Appeler le fixe ${landline.display}`}
        />
      </div>

      <div className="mt-3">
        <ActionTile
          href={profile.company.website}
          icon={<Globe {...iconProps} />}
          label="Visiter le site web"
          ariaLabel="Visiter le site web ESCALE (nouvel onglet)"
          external
        />
      </div>
    </section>
  );
}
