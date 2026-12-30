/** Marca, contacto y rutas. Único lugar donde se escriben a mano. */
export const MARCA = {
  nombre: 'Valley Labs',
  persona: 'Cristopher Valle',
  correo: 'cristopherval04@gmail.com',
  /** Para llamadas y SMS, con + y código de país. */
  telefono: '+50433644559',
  telefonoVisible: '+504 3364-4559',
  /** Solo dígitos, con código de país. */
  whatsapp: '50433644559',
  whatsappVisible: '+504 3364-4559',
  /** Código de Google Search Console (solo el valor de content). Vacío: no se agrega. */
  verificacionGoogle: 'i7_n-F1sWM-zF02r6ZV8Z2eDui9Isxp2FrAMU2A6OvY' as string,
  instagram: 'https://www.instagram.com/vale4_c',
} as const;

export type Idioma = 'en' | 'es';
export type Pagina = 'inicio' | 'portafolio' | 'contacto';
/** Sección desde la que se pide contacto (?tema= en el formulario). */
export const TEMAS = ['cotizar', 'software', 'sitio', 'obra', 'app'] as const;
export type Tema = (typeof TEMAS)[number];

export const LOCALES: Record<Idioma, string> = { en: 'en_US', es: 'es_HN' };

/** Prefijo cuando el sitio vive en una subcarpeta (GitHub Pages). Vacío con dominio propio. */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
/**
 * Dirección completa en el dominio principal, sin la subcarpeta. La copia de
 * GitHub Pages también apunta ahí, para que Google no vea dos sitios iguales.
 */
export const absoluta = (ruta: string) => new URL(ruta.slice(BASE.length) || '/', import.meta.env.SITE).href;
/** Recibe el formulario (worker/index.ts). La copia de GitHub Pages lo llama en el dominio principal. */
export const API_CONTACTO = BASE ? absoluta(`${BASE}/api/contacto`) : '/api/contacto';
/** Ruta de un archivo de public/. */
export const publico = (archivo: string) => `${BASE}/${archivo}`;

/** Inglés en la raíz (mercado de EE. UU.); español bajo /es. */
export const RUTAS: Record<Pagina, Record<Idioma, string>> = {
  inicio: { en: `${BASE}/`, es: `${BASE}/es` },
  portafolio: { en: `${BASE}/work`, es: `${BASE}/es/portafolio` },
  contacto: { en: `${BASE}/contact`, es: `${BASE}/es/contacto` },
};
