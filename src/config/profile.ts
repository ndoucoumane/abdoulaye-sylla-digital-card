/**
 * Source unique de toutes les informations de la carte de visite.
 * Aucune coordonnée ne doit être écrite en dur ailleurs dans l'application.
 */

export interface PhoneNumber {
  /** Format affiché, lisible par un humain. */
  display: string;
  /** Format international E.164, utilisé pour tel:, wa.me et la vCard. */
  e164: string;
}

export interface SocialLinks {
  linkedin?: string;
  facebook?: string;
  instagram?: string;
}

export const profile = {
  firstName: 'Abdoulaye',
  lastName: 'Sylla',
  fullName: 'Abdoulaye Sylla',
  jobTitle: 'Responsable Transit',

  /** Photo placée dans public/assets/. Laisser à null tant qu'aucune photo n'est fournie. */
  photo: null as string | null,

  /** Courte présentation professionnelle. Laisser vide tant qu'aucun texte n'est validé. */
  bio: '' as string,

  company: {
    name: 'ESCALE',
    legalName: "Entreprise Sénégalaise de Conseil et d'Action Logistique",
    website: 'https://escale-transit.com/',
  },

  contact: {
    mobile: { display: '+221 77 431 57 57', e164: '+221774315757' } satisfies PhoneNumber,
    landline: { display: '+221 33 801 10 06', e164: '+221338011006' } satisfies PhoneNumber,
    whatsapp: { display: '+221 77 431 57 57', e164: '+221774315757' } satisfies PhoneNumber,
    email: 'asyllalogistic@gmail.com',
  },

  whatsappMessage:
    'Bonjour Abdoulaye, je viens de découvrir votre carte de visite ESCALE et souhaiterais échanger avec vous.',

  address: {
    street: 'Central Park, Lot 310, Avenue',
    city: 'Dakar',
    country: 'Sénégal',
  },

  /** Renseigner une URL pour afficher le bouton correspondant. */
  social: {} as SocialLinks,

  vCardFileName: 'Abdoulaye-Sylla-ESCALE.vcf',

  /**
   * URL publique de la carte (encodée dans le QR Code).
   * Déduite du remote GitHub ; à confirmer après le premier déploiement.
   */
  publicUrl: 'https://ndoucoumane.github.io/abdoulaye-sylla-digital-card/',
} as const;

export type Profile = typeof profile;
