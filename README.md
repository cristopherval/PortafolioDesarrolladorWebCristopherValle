# Valley Labs

Sitio de Valley Labs y portafolio de Cristopher Valle.

**Stack:** Astro 5 · React 19 · TypeScript · Tailwind 4 · Cloudflare. Mismo patrón que BarberHN: sitio estático, sin servidor propio.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run check      # tipos en .astro
npm run typecheck  # tipos en .ts y .tsx
```

## Rutas

| Página | Inglés | Español |
|---|---|---|
| Inicio | `/` | `/es` |
| Portafolio | `/work` | `/es/portafolio` |
| Contacto | `/contact` | `/es/contacto` |

Cada idioma es una página real, para que Google indexe las dos.

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Marca, correo, WhatsApp y rutas | `src/config.ts` |
| Textos (misma clave en los dos) | `src/i18n/es.ts` y `src/i18n/en.ts` |
| Servicios, productos, proyectos y clientes | `src/data/` |
| Logos de clientes | `public/clientes/` |
| Capturas de proyectos (1200 px de ancho) | `src/assets/proyectos/` |
| Colores de marca | `@theme` en `src/styles/global.css` |
| Valle 3D (colores y recorrido de cámara) | `src/scripts/valle.ts` |
| Movimiento de secciones y carrusel | `src/scripts/inicio.ts` |

El portafolio conserva su diseño original y usa su propio CSS (`src/styles/portafolio.css`).

## Formulario de contacto

Lo recibe `worker/index.ts` en Cloudflare: guarda el mensaje en la base `valley-labs-mensajes` y lo manda a cristopherval04@gmail.com. Al responder ese correo se le contesta a la persona. Si el correo falla, se reintenta cada hora.

Para ver los mensajes guardados: `npx wrangler d1 execute valley-labs-mensajes --remote --command "SELECT * FROM mensajes ORDER BY id DESC LIMIT 20"`.

## Publicar

El sitio principal es **https://valleylabs.fitcore-hn.com** (Cloudflare). Se publica con `npm run publicar`.

Cada push a `main` actualiza además una copia en GitHub Pages (`.github/workflows/publicar.yml`), que le indica a Google que el original es el de Cloudflare.

## Google

1. En Google Search Console, agregar la propiedad con el tipo **Prefijo de URL** y la dirección del sitio.
2. Elegir **Etiqueta HTML** y pegar el valor de `content` en `verificacionGoogle` (`src/config.ts`). Publicar y verificar.
3. En **Sitemaps**, enviar `sitemap.xml`.

## Cambiar de dominio

Reemplazar `valleylabs.fitcore-hn.com` en `astro.config.mjs`, `wrangler.jsonc` y `public/robots.txt`, y publicar.

## Video de la portada

`src/assets/hero/`: versión ancha y versión vertical para teléfonos, sin audio, en bucle de 16 segundos, más una imagen fija de cada una. Para cambiarlo, reemplaza los cuatro archivos con los mismos nombres. Los clips son de [Mixkit](https://mixkit.co) (Stock Video Free License): 1728, 4809, 42644, 42664 y 42666.
