import type { APIRoute } from 'astro';
import { absoluta as url, RUTAS } from '../config';

export const GET: APIRoute = () => {
  const paginas = Object.values(RUTAS).flatMap((r) =>
    [r.en, r.es].map(
      (loc) =>
        `<url><loc>${url(loc)}</loc><xhtml:link rel="alternate" hreflang="en" href="${url(r.en)}"/><xhtml:link rel="alternate" hreflang="es" href="${url(r.es)}"/></url>`,
    ),
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${paginas.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
