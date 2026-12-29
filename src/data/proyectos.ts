import type { ImageMetadata } from 'astro';
import type { Clave } from '../i18n';
import santoyos from '../assets/proyectos/santoyos-concrete.jpg';
import fitcore from '../assets/proyectos/fitcore-hn.jpg';
import maderas from '../assets/proyectos/maderas-de-honduras.jpg';
import sotos from '../assets/proyectos/sotos-dog-grooming.jpg';
import gladis from '../assets/proyectos/portafolio-gladis-morazan.jpg';

interface Proyecto {
  /** Prefijo de sus textos: <id>.cat, <id>.alt y <id>.aria. */
  id: 'santoyos' | 'fitcore' | 'maderas' | 'sotos' | 'gladis';
  nombre: string;
  /** Si el nombre cambia con el idioma. */
  nombreClave?: Clave;
  url: string;
  imagen: ImageMetadata;
  etiqueta?: Clave;
  /** Descripción para el inicio. Con ella, el proyecto aparece ahí. */
  resumen?: Clave;
}

/** Orden del portafolio. */
export const PROYECTOS: Proyecto[] = [
  { id: 'santoyos', nombre: 'Santoyo’s Concrete Work', url: 'https://santoyosconcrete.com', imagen: santoyos, etiqueta: 'tag.quotes', resumen: 'home.work.santoyos' },
  { id: 'fitcore', nombre: 'FitCore HN', url: 'https://fitcore-hn.com', imagen: fitcore, etiqueta: 'tag.ecommerce', resumen: 'home.work.fitcore' },
  { id: 'maderas', nombre: 'Maderas de Honduras', url: 'https://maderasdehonduras.com', imagen: maderas, etiqueta: 'tag.catalog' },
  { id: 'sotos', nombre: 'Soto’s Dog Grooming', url: 'https://sotosdoggrooming.com', imagen: sotos, etiqueta: 'tag.booking', resumen: 'home.work.sotos' },
  { id: 'gladis', nombre: 'Portafolio Digital', nombreClave: 'gladis.name', url: 'https://cristopherval.github.io/Portafolio-Gladis-Alondra-Morazan/', imagen: gladis },
];
