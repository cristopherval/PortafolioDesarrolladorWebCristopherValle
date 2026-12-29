import type { Idioma } from '../config';
import es, { type Clave } from './es';
import en from './en';

export type { Clave };

const DICCIONARIOS: Record<Idioma, Record<Clave, string>> = { es, en };

/** Cada idioma es una página real, así que se traduce al compilar. */
export function traductor(idioma: Idioma): (clave: Clave) => string {
  return (clave) => DICCIONARIOS[idioma][clave];
}
