/** Demo de peluquería canina: pantallas. Lo usan el servidor (primer paso) y el navegador. */
import type { TextosPerros } from '../i18n/demos';
import { esc } from './demo-obra-vistas';

export interface Fotos { nombre: string; dueno: string; raza: string; detalles: string; corte: string }
export const nuevoPerro = () => ({ nombre: '', dueno: '', apellido: '', telefono: '', raza: '', color: '', sexo: '', corte: '' });
export type Perro = ReturnType<typeof nuevoPerro>;
export interface Cita { hora: string; nombre: string; raza: string; servicio: string; estado: string; aviso: boolean; foto: string; precio: number; nueva?: boolean }

export const RAZAS = ['Beagle', 'Chihuahua', 'Dachshund', 'French Bulldog', 'Golden Retriever', 'Labrador', 'Maltese', 'Pomeranian', 'Poodle', 'Schnauzer', 'Shih Tzu', 'Yorkshire Terrier'];
/** Pasos que se pueden saltar. */
export const OPCIONAL = [false, false, true, true, true, true];

const pon = (s: string, p: Perro) => esc(s.replace('{perro}', p.nombre || '…'));
const foto = (src: string) => `<div class="p-foto" data-entra><img src="${src}" alt="" width="720" height="560" decoding="async"></div>`;
const pregunta = (q: string, sub = '') => `<h4 tabindex="-1" data-entra>${q}</h4>${sub ? `<p class="p-sub" data-entra>${sub}</p>` : ''}`;
const entrada = (clave: keyof Perro, valor: string, extra = '') =>
  `<input class="p-entrada" data-dato="${clave}" type="text" autocomplete="off" spellcheck="false" maxlength="24" value="${esc(valor)}" ${extra}>`;

export function chips(t: TextosPerros, escrito: string) {
  const q = escrito.trim().toLowerCase();
  const hallados = RAZAS.filter((r) => r.toLowerCase().includes(q)).slice(0, q ? 5 : 6);
  const exacta = RAZAS.some((r) => r.toLowerCase() === q);
  return hallados.map((r) => `<button type="button" data-raza="${r}" class="${r.toLowerCase() === q ? 'is-on' : ''}">${r}</button>`).join('') +
    (q && !exacta ? `<button type="button" class="p-mas" data-raza="${esc(escrito.trim())}">+ ${esc(t.agregar.replace('{raza}', escrito.trim()))}</button>` : '');
}

export function vistaPaso(t: TextosPerros, paso: number, p: Perro, f: Fotos): string {
  const cuerpo = [
    () => foto(f.nombre) + pregunta(t.qNombre) + `<div data-entra>${entrada('nombre', p.nombre, `aria-label="${t.qNombre}" placeholder="${t.phNombre}"`)}</div>`,
    () => foto(f.dueno) + pregunta(t.qDueno) + `<div class="p-par" data-entra><label>${t.nombre}${entrada('dueno', p.dueno)}</label><label>${t.apellido}${entrada('apellido', p.apellido)}</label></div>`,
    () => `<div class="p-icono" data-entra><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>` +
      pregunta(t.qTelefono, pon(t.sTelefono, p)) + `<div data-entra>${entrada('telefono', p.telefono, `inputmode="numeric" aria-label="${t.qTelefono}" placeholder="(555) 123-4567"`)}</div>`,
    () => foto(f.raza) + pregunta(pon(t.qRaza, p), t.sRaza) + `<div class="p-lupa" data-entra>${entrada('raza', p.raza, `aria-label="${t.raza}" placeholder="${t.phRaza}"`)}</div><div class="p-chips" data-chips data-entra>${chips(t, p.raza)}</div>`,
    () => foto(f.detalles) + pregunta(pon(t.qDetalles, p)) +
      `<div class="p-grupo" data-entra><b>${t.color}</b><div class="p-chips">${t.colores.map((c) => `<button type="button" data-color="${c}" aria-pressed="${p.color === c}">${c}</button>`).join('')}</div></div>
       <div class="p-grupo" data-entra><b>${t.sexo}</b><div class="p-sexo"><button type="button" data-sexo="${t.macho}" aria-pressed="${p.sexo === t.macho}"><span>♂</span>${t.macho}</button><button type="button" data-sexo="${t.hembra}" aria-pressed="${p.sexo === t.hembra}"><span>♀</span>${t.hembra}</button></div></div>`,
    () => foto(f.corte) + pregunta(pon(t.qCorte, p), t.sCorte) + `<div data-entra><textarea class="p-entrada" data-dato="corte" rows="2" maxlength="90" aria-label="${t.corte}" placeholder="${t.phCorte}">${esc(p.corte)}</textarea></div>`,
  ][paso]!();
  return `<div class="p-tarjeta">${cuerpo}<p class="p-error" role="alert" hidden></p><div class="p-botones" data-entra>${paso ? `<button type="button" class="p-atras" data-ir="-1">${t.atras}</button>` : ''}${OPCIONAL[paso] ? `<button type="button" class="p-saltar" data-saltar>${t.saltar}</button>` : ''}<button type="submit" class="p-sig">${paso === 5 ? t.enviar : t.siguiente}</button></div></div>`;
}

export const encabezado = (t: TextosPerros, paso: number) =>
  `<div class="p-meta"><b>${t.registro}</b><span>${t.paso.replace('{n}', String(paso + 1))}</span></div><div class="p-avance"><span style="--a:${(paso + 1) / 6}"></span></div>`;

export const vistaListo = (t: TextosPerros, p: Perro) =>
  `<div class="p-tarjeta p-listo"><div class="p-amor" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i style="--g:${i * 36}deg;--d:${(i % 4) * 50}ms">♥</i>`).join('')}<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10-9.300C.4 8.6 2.1 4.5 6 4.500c2.2 0 3.5 1.2 4.3 2.400l1.7 2.4 1.7-2.400c.8-1.2 2.1-2.4 4.3-2.4 3.9 0 5.6 4.1 4 7.200C19.5 16.4 12 21 12 21z"/></svg></div>
  <h4 tabindex="-1">${pon(t.listo, p)}</h4><p class="p-sub">${t.listoSub}</p><button type="button" class="p-sig" data-negocio="nuevos">${t.ver}</button></div>`;

export function vistaNegocio(t: TextosPerros, pestana: 'nuevos' | 'hoy', p: Perro | null, citas: Cita[], f: Fotos): string {
  const dato = (k: string, v: string) => `<div><dt>${k}</dt><dd class="${v ? '' : 'vacio'}">${esc(v || t.sinDato)}</dd></div>`;
  const nuevos = p
    ? `<div class="p-ficha"><p class="p-etiqueta">${t.revisar}</p><div class="p-quien"><img src="${f.nombre}" alt=""><p><b>${esc(p.nombre)}</b>${esc([p.raza, p.sexo, p.color].filter(Boolean).join(', ') || t.sinDato)}</p></div>
       <dl>${dato(t.dueno, `${p.dueno} ${p.apellido}`.trim())}${dato(t.telefono, p.telefono)}${dato(t.corte, p.corte)}</dl><div class="p-botones"><button type="button" class="p-atras" data-descartar>${t.rechazar}</button><button type="button" class="p-sig" data-aprobar>${t.aprobar}</button></div></div>`
    : `<p class="p-nada">${t.nada}</p>`;
  const hoy = `<div class="p-datos"><p><b>${citas.length}</b>${t.perrosHoy}</p><p><b>$${citas.reduce((s, c) => s + c.precio, 0)}</b>${t.ingresos}</p><p class="alerta"><b>${citas.filter((c) => c.aviso).length}</b>${t.porVencer}</p></div>
    <h4 class="p-titulo">${t.citas}</h4><ul class="p-citas">${citas.map((c) => `<li class="${c.nueva ? 'nueva' : ''}"><time>${c.hora}</time><img src="${c.foto}" alt=""><p><b>${esc(c.nombre)}</b>${esc(c.raza ? `${c.raza}, ${c.servicio}` : c.servicio)}<span class="${c.aviso ? 'alerta' : ''}">${c.estado}</span></p></li>`).join('')}</ul>`;
  return `<div class="p-tabs"><button type="button" data-negocio="nuevos" aria-pressed="${pestana === 'nuevos'}">${t.nuevos}${p ? ' <i>1</i>' : ''}</button><button type="button" data-negocio="hoy" aria-pressed="${pestana === 'hoy'}">${t.hoy}</button></div>${pestana === 'nuevos' ? nuevos : hoy}<button type="button" class="p-saltar p-otra" data-reiniciar>${t.otra}</button>`;
}
