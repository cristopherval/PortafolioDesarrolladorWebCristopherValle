/** Demo de peluquería canina en el navegador. No se guarda ni se envía nada. */
import type { Idioma } from '../config';
import type { TextosPerros } from '../i18n/demos';
import { chips, encabezado, nuevoPerro, vistaListo, vistaNegocio, vistaPaso, type Cita, type Fotos } from './demo-perros-vistas';

const tel = document.querySelector<HTMLFormElement>('#demoPerros')!;
const cabeza = tel.querySelector<HTMLElement>('[data-cabeza]')!;
const zona = tel.querySelector<HTMLElement>('[data-zona]')!;
const marca = tel.querySelector<HTMLElement>('[data-marca]')!;
const datos = JSON.parse(tel.querySelector('script')!.textContent!) as { textos: Record<Idioma, TextosPerros>; fotos: Fotos };
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const f = datos.fotos;

let idioma: Idioma = document.documentElement.lang === 'es' ? 'es' : 'en';
let p = nuevoPerro();
let paso = 0;
let vista: 'registro' | 'listo' | 'nuevos' | 'hoy' = 'registro';
let porRevisar = false;
let citaNueva: { nombre: string; raza: string } | null = null;
const t = () => datos.textos[idioma];

const citas = (): Cita[] => [
  { hora: '9:00', nombre: 'Rocky', raza: 'Rottweiler', servicio: t().bano, estado: t().vacunas, aviso: false, foto: f.detalles, precio: 45 },
  { hora: '10:30', nombre: 'Nala', raza: 'Chihuahua', servicio: t().servicio, estado: t().vence, aviso: true, foto: f.raza, precio: 60 },
  { hora: '1:00', nombre: 'Coco', raza: 'Labrador', servicio: t().servicio, estado: t().vacunas, aviso: false, foto: f.corte, precio: 75 },
  ...(citaNueva ? [{ hora: '2:30', ...citaNueva, servicio: t().servicio, estado: t().falta, aviso: true, foto: f.nombre, precio: 65, nueva: true }] : []),
];

function pintar(dir = 0) {
  const registro = vista === 'registro';
  tel.lang = idioma;
  marca.textContent = t().marca;
  tel.querySelectorAll<HTMLElement>('[data-idioma]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.idioma === idioma)));
  if (!registro) cabeza.innerHTML = '';
  else if (!cabeza.firstElementChild) cabeza.innerHTML = encabezado(t(), paso);
  else {
    cabeza.querySelector('.p-meta b')!.textContent = t().registro;
    cabeza.querySelector('.p-meta span')!.textContent = t().paso.replace('{n}', String(paso + 1));
    cabeza.querySelector<HTMLElement>('.p-avance span')!.style.setProperty('--a', String((paso + 1) / 6));
  }
  zona.innerHTML =
    vista === 'registro' ? vistaPaso(t(), paso, p, f)
    : vista === 'listo' ? vistaListo(t(), p)
    : vistaNegocio(t(), vista, porRevisar ? p : null, citas(), f);
  zona.scrollTop = 0;
  if (!dir || quieto.matches) return;
  zona.firstElementChild?.animate([{ opacity: 0, transform: `translateX(${dir * 56}px)` }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.22,.61,.36,1)' });
  zona.querySelectorAll('[data-entra]').forEach((n, i) =>
    n.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: 50 + i * 55, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'backwards' }));
}

function error(texto: string) {
  const caja = zona.querySelector<HTMLElement>('.p-error')!;
  caja.textContent = texto;
  caja.hidden = false;
  if (!quieto.matches) caja.animate([{ transform: 'none' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], { duration: 300 });
  zona.querySelector<HTMLElement>('.p-entrada')?.focus({ preventScroll: true });
}

function avanzar(saltar = false) {
  if (saltar && paso === 2) p.telefono = '';
  if (paso === 0 && !p.nombre.trim()) return error(t().eNombre);
  if (paso === 1 && !p.dueno.trim()) return error(t().eDueno);
  if (paso === 2 && p.telefono && p.telefono.replace(/\D/g, '').length !== 10) return error(t().eTelefono);
  if (paso === 5) {
    vista = 'listo';
    porRevisar = true;
  } else paso++;
  pintar(1);
  zona.querySelector<HTMLElement>('h4')?.focus({ preventScroll: true });
}

tel.addEventListener('submit', (ev) => {
  ev.preventDefault();
  if (vista === 'registro') avanzar();
});
tel.addEventListener('input', (ev) => {
  const el = ev.target as HTMLInputElement;
  const clave = el.dataset.dato as keyof typeof p | undefined;
  if (!clave) return;
  if (clave === 'telefono') {
    const d = el.value.replace(/\D/g, '').slice(0, 10);
    el.value = d.length > 6 ? `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}` : d.length > 3 ? `(${d.slice(0, 3)}) ${d.slice(3)}` : d;
  }
  p[clave] = el.value;
  if (clave === 'raza') zona.querySelector('[data-chips]')!.innerHTML = chips(t(), el.value);
  zona.querySelector<HTMLElement>('.p-error')!.hidden = true;
});
tel.addEventListener('click', (ev) => {
  const b = (ev.target as Element).closest<HTMLElement>('button');
  if (!b) return;
  const d = b.dataset;
  const marcar = (clave: 'color' | 'sexo', valor: string) => {
    p[clave] = p[clave] === valor ? '' : valor;
    b.parentElement!.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b && !!p[clave])));
  };
  if (d.idioma) {
    // Color y sexo se guardan como texto: se traducen junto con la pantalla
    const antes = t();
    idioma = d.idioma as Idioma;
    const i = antes.colores.indexOf(p.color);
    if (i >= 0) p.color = t().colores[i]!;
    if (p.sexo) p.sexo = p.sexo === antes.macho ? t().macho : t().hembra;
    pintar();
  } else if (d.ir) {
    paso--;
    pintar(-1);
  } else if ('saltar' in d) avanzar(true);
  else if (d.raza) {
    p.raza = d.raza;
    zona.querySelector<HTMLInputElement>('.p-entrada')!.value = d.raza;
    zona.querySelector('[data-chips]')!.innerHTML = chips(t(), d.raza);
  } else if (d.color) marcar('color', d.color);
  else if (d.sexo) marcar('sexo', d.sexo);
  else if (d.negocio) {
    vista = d.negocio as 'nuevos' | 'hoy';
    pintar(1);
  } else if ('aprobar' in d) {
    citaNueva = { nombre: p.nombre.trim(), raza: p.raza.trim() };
    porRevisar = false;
    vista = 'hoy';
    pintar(1);
    zona.scrollTo({ top: zona.scrollHeight, behavior: quieto.matches ? 'auto' : 'smooth' });
  } else if ('descartar' in d) {
    porRevisar = false;
    pintar();
  } else if ('reiniciar' in d) {
    p = nuevoPerro();
    paso = 0;
    porRevisar = false;
    citaNueva = null;
    vista = 'registro';
    pintar(-1);
  }
});
pintar();
