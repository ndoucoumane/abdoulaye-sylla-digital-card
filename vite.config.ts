import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { profile } from './src/config/profile.ts';
import { generateVCard, VCARD_MIME_TYPE } from './src/utils/generateVCard.ts';

const base = '/abdoulaye-sylla-digital-card/';

/**
 * Publie la fiche contact comme un vrai fichier statique : contrairement à un Blob créé
 * dans la page, il s'ouvre aussi depuis les navigateurs intégrés (lecteurs QR, WhatsApp…).
 */
function vCardFile(): Plugin {
  return {
    name: 'escale-vcard',
    configureServer(server) {
      server.middlewares.use(`${base}${profile.vCardFileName}`, (_req, res) => {
        res.setHeader('Content-Type', VCARD_MIME_TYPE);
        res.end(generateVCard(profile));
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: profile.vCardFileName, source: generateVCard(profile) });
    },
  };
}

/** Les balises Open Graph exigent des URL absolues : elles sont tirées de profile.publicUrl. */
function publicUrlPlaceholder(): Plugin {
  return {
    name: 'escale-public-url',
    transformIndexHtml: (html) => html.replaceAll('%CARD_PUBLIC_URL%', profile.publicUrl),
  };
}

// GitHub Pages sert le site sous /<nom-du-repository>/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), vCardFile(), publicUrlPlaceholder()],
  build: {
    rolldownOptions: {
      // Le générateur de QR Code est une page séparée : la carte publique ne charge pas la bibliothèque qrcode.
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        qr: fileURLToPath(new URL('./qr/index.html', import.meta.url)),
      },
    },
  },
});
