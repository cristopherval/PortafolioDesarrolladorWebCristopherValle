/**
 * Servicios en orden de importancia: primero lo que ya se puede demostrar.
 * Textos en i18n: home.<id>.t y home.<id>.d. Su dibujo está en escenas.ts.
 */
export const SERVICIOS = ['s1', 's2', 's4', 's8', 's5', 's3', 's6', 's7', 's9'] as const;

/** Los mismos servicios, agrupados para el menú de la barra. */
export const GRUPOS = [
  { id: 'software', servicios: ['s4', 's5', 's8', 's9'] },
  { id: 'web', servicios: ['s1', 's2', 's3', 's7', 's6'] },
] as const;
