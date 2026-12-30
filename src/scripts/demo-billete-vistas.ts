/** Demo de Billete HN: datos, cuentas y pantallas. Lo usan el servidor (primera vista) y el navegador. */
import type { Idioma } from '../config';
import type { TextosBillete } from '../i18n/demos';
import { dos, esc } from './demo-obra-vistas';

export const GASTOS = ['comida', 'transporte', 'casa', 'ocio'] as const;
export const INGRESOS = ['salario', 'extra'] as const;
export type Cat = (typeof GASTOS)[number] | (typeof INGRESOS)[number];
export type Tipo = 'ingreso' | 'gasto';
export interface Mov { id: number; cat: Cat; monto: number; nota: string }

const ICONOS: Record<Cat, [color: string, dibujo: string]> = {
  comida: ['#d6362f', 'M5 3v7a3 3 0 0 0 2 2.800V21h2v-8.200A3 3 0 0 0 11 10V3H9.500v6h-1V3h-1v6h-1V3zM17 3c-2 1-3 3.500-3 7v3h2v8h2V3z'],
  transporte: ['#2563a8', 'M6 3h12a2 2 0 0 1 2 2v11a2 2 0 0 1-1 1.700V20h-3v-2H8v2H5v-2.300A2 2 0 0 1 4 16V5a2 2 0 0 1 2-2zm0 3v5h12V6zm1.500 7.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zm9 0a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3z'],
  casa: ['#7a4fb0', 'M4 11l8-7 8 7v9h-5v-6H9v6H4z'],
  ocio: ['#b56a00', 'M12 3l2.700 5.600 6.100.800-4.500 4.200 1.100 6.100L12 16.800 6.600 19.700l1.100-6.100L3.200 9.400l6.100-.800z'],
  salario: ['#057856', 'M11 4h2v11l4-4 1.400 1.400L12 18.800 5.600 12.400 7 11l4 4z'],
  extra: ['#057856', 'M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z'],
};
const FLECHA = 'M11 4h2v11l4-4 1.400 1.400L12 18.800 5.600 12.400 7 11l4 4z';
/** Datos inventados, en dólares. En lempiras se multiplican por t.factor. */
const BASE: [Cat, number][] = [['salario', 1700], ['extra', 200], ['casa', 350], ['comida', 84.5], ['transporte', 91.5], ['comida', 50], ['ocio', 50]];
const TOPES: Record<(typeof GASTOS)[number], number> = { comida: 200, transporte: 120, casa: 400, ocio: 180 };

export const esGasto = (c: Cat) => (GASTOS as readonly string[]).includes(c);
export const movimientos = (t: TextosBillete): Mov[] => BASE.map(([cat, monto], i) => ({ id: i + 1, cat, monto: monto * t.factor, nota: t.notas[i] ?? '' })).reverse();
export const plata = (t: TextosBillete, v: number) => (v < 0 ? '-' : '') + t.moneda + dos(Math.abs(v));

/** Mes en curso y días que le quedan, contando hoy. */
export function mesActual(idioma: Idioma, hoy = new Date()) {
  const texto = hoy.toLocaleDateString(idioma === 'es' ? 'es' : 'en-US', { month: 'long', year: 'numeric' });
  const fin = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
  return { mes: texto.charAt(0).toUpperCase() + texto.slice(1), dias: fin - hoy.getDate() + 1 };
}

const icono = (d: string, clase = '', color = '') =>
  `<i class="b-ic ${clase}"${color ? ` style="--c:${color}"` : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg></i>`;
const fila = (t: TextosBillete, ic: string, nombre: string, gastado: number, tope: number, extra = '') => {
  const parte = tope ? gastado / tope : 0;
  return `<div class="b-fila${parte > 1 ? ' pasado' : ''}">${ic}<p><b>${nombre}</b>${t.de.replace('{a}', plata(t, gastado)).replace('{b}', plata(t, tope))}</p><em>${Math.round(parte * 100)}%</em>
<span class="b-riel"><span style="--a:${Math.min(1, parte).toFixed(3)}"></span></span>${extra}</div>`;
};

export function vistaInicio(t: TextosBillete, movs: Mov[], idioma: Idioma) {
  const { mes, dias } = mesActual(idioma);
  const suma = (f: (m: Mov) => boolean) => movs.filter(f).reduce((a, m) => a + m.monto, 0);
  const ingresos = suma((m) => !esGasto(m.cat));
  const gastos = suma((m) => esGasto(m.cat));
  const tope = GASTOS.reduce((a, c) => a + TOPES[c], 0) * t.factor;
  const queda = tope - gastos;
  const consejo = queda >= 0 ? t.porDia.replace('{x}', plata(t, queda / dias)) : t.pasado.replace('{x}', plata(t, -queda));
  return `<div class="b-acciones"><button type="button" class="b-verde" data-nuevo="ingreso">+ ${t.ingreso}</button><button type="button" class="b-verde" data-nuevo="gasto">− ${t.gasto}</button></div>
<p class="b-mes">${mes}</p>
<section class="b-tarjeta"><p class="b-chico">${t.balance}</p><p class="b-balance">${plata(t, ingresos - gastos)}</p>
<div class="b-dos"><p class="b-dato">${icono(FLECHA, 'suave')}<span>${t.ingresos}<b>${plata(t, ingresos)}</b></span></p><p class="b-dato">${icono(FLECHA, 'suave rojo')}<span>${t.gastos}<b>${plata(t, gastos)}</b></span></p></div></section>
<section class="b-tarjeta"><h4>${t.presupuesto}</h4>
${fila(t, icono('M12 3a9 9 0 1 0 9 9h-9z', '', '#12332a'), t.totalMes, gastos, tope, `<small>${consejo}</small>`)}
${GASTOS.map((c) => fila(t, icono(ICONOS[c][1], '', ICONOS[c][0]), t.cats[c], suma((m) => m.cat === c), TOPES[c] * t.factor)).join('')}</section>`;
}

export function vistaMovs(t: TextosBillete, movs: Mov[]) {
  if (!movs.length) return `<p class="b-vacio">${t.vacio}</p>`;
  return `<section class="b-tarjeta"><h4>${t.movs}</h4><ul class="b-movs">${movs.map((m) => {
    const nombre = t.cats[m.cat];
    return `<li>${icono(ICONOS[m.cat][1], '', ICONOS[m.cat][0])}<p><b>${esc(m.nota || nombre)}</b>${nombre}</p><em${esGasto(m.cat) ? '' : ' class="mas"'}>${esGasto(m.cat) ? '−' : '+'}${plata(t, m.monto)}</em><button type="button" data-borrar="${m.id}" aria-label="${t.borrar}: ${esc(m.nota || nombre)}">×</button></li>`;
  }).join('')}</ul></section>`;
}

export function vistaNuevo(t: TextosBillete, tipo: Tipo) {
  const cats = tipo === 'gasto' ? GASTOS : INGRESOS;
  return `<section class="b-tarjeta"><h4>${tipo === 'gasto' ? t.nuevoGasto : t.nuevoIngreso}</h4>
<label class="b-campo">${t.monto} (${t.moneda.trim()})<input data-monto type="number" inputmode="decimal" min="0" step="0.01" placeholder="0.00"></label>
<p class="b-campo" id="b-cat">${t.categoria}</p><div class="b-chips" role="group" aria-labelledby="b-cat">${cats.map((c, i) => `<button type="button" data-cat="${c}" aria-pressed="${i === 0}">${t.cats[c]}</button>`).join('')}</div>
<label class="b-campo">${t.nota}<input data-nota type="text" maxlength="30" placeholder="${t.notaEj}"></label>
<p class="b-error" role="alert" hidden>${t.eMonto}</p>
<div class="b-acciones"><button type="button" class="b-blanco" data-ver="inicio">${t.cancelar}</button><button type="button" class="b-verde" data-guardar>${t.guardar}</button></div></section>`;
}
