import QRCode, { type QRCodeToStringOptions } from 'qrcode';

/** Taille du PNG : 2048 px ≈ 17 cm à 300 dpi, suffisant pour l'impression. */
export const QR_PNG_SIZE = 2048;

const baseOptions = {
  // Niveau Q (~25 % de redondance) : résiste aux salissures et aux impressions imparfaites.
  errorCorrectionLevel: 'Q',
  // Zone de silence de 4 modules, le minimum recommandé par la norme ISO/IEC 18004.
  margin: 4,
  // Vert profond ESCALE sur blanc : contraste ≈ 12:1, aussi lisible qu'un noir.
  color: { dark: '#063D27', light: '#FFFFFF' },
} as const;

export type QRUrlCheck = { ok: true; url: string } | { ok: false; reason: string };

/** Le QR Code définitif ne doit encoder qu'une URL publique en HTTPS, jamais une adresse locale. */
export function checkPublicUrl(input: string): QRUrlCheck {
  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return { ok: false, reason: 'Adresse invalide.' };
  }
  if (url.protocol !== 'https:') return { ok: false, reason: "L'adresse doit commencer par https://." };
  if (/^(localhost|127\.|0\.0\.0\.0|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|\[::1\])/.test(url.hostname)) {
    return { ok: false, reason: 'Une adresse locale ne peut pas être encodée dans le QR Code définitif.' };
  }
  return { ok: true, url: url.href };
}

export const generateQRCodeSVG = (url: string) =>
  QRCode.toString(url, { ...baseOptions, type: 'svg' } satisfies QRCodeToStringOptions);

export const generateQRCodePNG = (url: string) =>
  QRCode.toDataURL(url, { ...baseOptions, type: 'image/png', width: QR_PNG_SIZE });
