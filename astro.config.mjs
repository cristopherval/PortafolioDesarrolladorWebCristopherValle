// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Mismo patrón que BarberHN: sitio estático, Tailwind v4 por plugin, tokens en
// src/styles/global.css. `site` es el dominio principal: sale en canonical,
// hreflang, sitemap y la imagen al compartir. BASE_PATH solo lo usa GitHub Pages.
const base = process.env.BASE_PATH || '';

export default defineConfig({
  site: 'https://valleylabs.fitcore-hn.com',
  base: base || '/',
  // Dirección del sitio anterior: que los enlaces ya compartidos sigan sirviendo
  redirects: { '/contacto': `${base}/es/contacto` },
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
