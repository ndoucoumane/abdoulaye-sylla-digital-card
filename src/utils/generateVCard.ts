import type { Profile } from '../config/profile.ts';

export const VCARD_MIME_TYPE = 'text/vcard;charset=utf-8';

const CRLF = '\r\n';
/** RFC 2425 : 75 octets maximum par ligne, hors CRLF. */
const MAX_LINE_OCTETS = 75;

/** Échappe une valeur texte (RFC 2426 §4) : antislash, virgule, point-virgule, retour à la ligne. */
const escapeText = (value: string) =>
  value.replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\r?\n/g, '\\n');

/** Les composants structurés (N, ADR) sont séparés par « ; », chacun échappé individuellement. */
const structured = (...parts: string[]) => parts.map(escapeText).join(';');

const encoder = new TextEncoder();

/** Replie une ligne trop longue sans couper un caractère UTF-8 multi-octets. */
function foldLine(line: string): string {
  const chunks: string[] = [];
  let current = '';
  let octets = 0;
  for (const char of line) {
    const size = encoder.encode(char).length;
    // Les lignes de continuation commencent par une espace, qui compte dans la limite.
    const limit = chunks.length === 0 ? MAX_LINE_OCTETS : MAX_LINE_OCTETS - 1;
    if (octets + size > limit) {
      chunks.push(current);
      current = '';
      octets = 0;
    }
    current += char;
    octets += size;
  }
  chunks.push(current);
  return chunks.join(`${CRLF} `);
}

/** Les clients Android anciens attendent CHARSET=UTF-8 sur les valeurs non ASCII. */
const property = (name: string, value: string) =>
  /[^\x20-\x7e]/.test(value) ? `${name};CHARSET=UTF-8:${value}` : `${name}:${value}`;

export function generateVCard(profile: Profile): string {
  const { firstName, lastName, fullName, jobTitle, company, contact, address } = profile;

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    property('N', structured(lastName, firstName, '', '', '')),
    property('FN', escapeText(fullName)),
    property('ORG', escapeText(company.name)),
    property('TITLE', escapeText(jobTitle)),
    `TEL;TYPE=CELL,VOICE:${contact.mobile.e164}`,
    `TEL;TYPE=WORK,VOICE:${contact.landline.e164}`,
    `EMAIL;TYPE=INTERNET,WORK:${contact.email}`,
    property('ADR;TYPE=WORK', structured('', '', address.street, address.city, '', '', address.country)),
    `URL:${company.website}`,
    'END:VCARD',
  ];

  return lines.map(foldLine).join(CRLF) + CRLF;
}
