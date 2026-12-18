import { profile, type PhoneNumber } from '../config/profile.ts';

export const telLink = (phone: PhoneNumber) => `tel:${phone.e164}`;

export const mailtoLink = () => `mailto:${profile.contact.email}`;

/** wa.me attend le numéro sans « + » ; le texte reste modifiable dans WhatsApp avant envoi. */
export const whatsappLink = () =>
  `https://wa.me/${profile.contact.whatsapp.e164.replace('+', '')}?text=${encodeURIComponent(profile.whatsappMessage)}`;

export const formattedAddress = () => {
  const { street, city, country } = profile.address;
  return `${street}, ${city}, ${country}`;
};

/** Recherche Google Maps sur l'adresse textuelle, sans coordonnées GPS. */
export const mapsLink = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`ESCALE, ${formattedAddress()}`)}`;

export const displayUrl = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '');
