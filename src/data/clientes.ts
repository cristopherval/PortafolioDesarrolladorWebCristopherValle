/**
 * Clientes del carrusel y de la página de contacto. Logos en public/clientes. Versiones en
 * vector, en blanco y negro. Sin `url` la tarjeta no enlaza.
 * `rotulo` escribe el nombre junto al logo cuando el logo es solo un símbolo.
 * Sin `logo` se escribe solo el nombre.
 */
export interface Cliente {
  nombre: string;
  logo?: string;
  url?: string;
  rotulo?: boolean;
}

export const CLIENTES: Cliente[] = [
  { nombre: 'Santoyo’s Concrete Work', logo: 'santoyos-bn.svg', url: 'https://santoyosconcrete.com' },
  { nombre: 'Soto’s Dog Grooming', url: 'https://sotosdoggrooming.com' },
  { nombre: 'Fireland', logo: 'fireland-bn.svg', url: 'https://firelandwood.com' },
  { nombre: 'FitCore HN', logo: 'fitcore-bn.svg', url: 'https://fitcore-hn.com' },
  { nombre: 'Maderas de Honduras', logo: 'maderas-bn.svg', url: 'https://maderasdehonduras.com', rotulo: true },
  { nombre: 'SETES', logo: 'setes-bn.svg' },
];
