import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages sert le site sous /<nom-du-repository>/
export default defineConfig({
  base: '/abdoulaye-sylla-digital-card/',
  plugins: [react(), tailwindcss()],
});
