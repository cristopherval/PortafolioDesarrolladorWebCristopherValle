/** Demo de concreto: estado, cálculos y pantallas. Lo usan el servidor (primera vista) y el navegador. */
import type { TextosObra } from '../i18n/demos';

export type Tipo = 'losas' | 'zapatas' | 'demos';
type Medidas = [largo: string, ancho: string, grosor: string];
/** Precios inventados: no son los de ningún cliente. */
const GRUPOS = [
  { id: 'gMateriales', items: [['c3000', 150, 14], ['varilla4', 7, 60]] },
  { id: 'gTrabajo', items: [['excavadora', 280, 1], ['obrero', 200, 4]] },
] as const;

export interface Cotizacion { id: number; cliente: string; trabajo: string; total: number; costo: number; pagado: number; firmada: boolean }
export const nuevoEstado = () => ({
  losas: [['30', '20', '4']] as Medidas[],
  zapatas: [['100', '12', '12']] as Medidas[],
  demos: [['', '', '4']] as Medidas[],
  precioDemo: '3',
  precioPie: '9',
  espaciado: '16',
  cant: Object.fromEntries(GRUPOS.flatMap((g) => g.items.map(([id, , c]) => [id, c ? String(c) : '']))) as Record<string, string>,
  precio: Object.fromEntries(GRUPOS.flatMap((g) => g.items.map(([id, p]) => [id, String(p)]))) as Record<string, string>,
  trabajo: '',
  cliente: '',
});
export type Estado = ReturnType<typeof nuevoEstado>;

export const num = (v: string | undefined) => Math.min(100000, Math.max(0, parseFloat(v ?? '') || 0));
export const dos = (v: number) => v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const dinero = (v: number) => (v < 0 ? '-$' : '$') + dos(Math.abs(v));
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const medida = (tipo: Tipo, m: Medidas) => {
  const [l, a, g] = m.map(num) as [number, number, number];
  if (tipo === 'losas') return (l * a * (g / 12)) / 27;
  if (tipo === 'zapatas') return (l * (a / 12) * (g / 12)) / 27;
  return l * a;
};
const suma = (v: number[]) => v.reduce((a, b) => a + b, 0);

/** Todos los números de la pantalla, por el nombre de su casilla (data-v). */
export function valores(e: Estado) {
  const area = suma(e.losas.map(([l, a]) => num(l) * num(a)));
  const yardas = suma(e.losas.map((m) => medida('losas', m)));
  const footing = suma(e.zapatas.map((m) => medida('zapatas', m)));
  const pies = suma(e.demos.map((m) => medida('demos', m)));
  const varilla = area / (num(e.espaciado) || 16);
  const demolicion = pies * num(e.precioDemo);
  const precio = area * num(e.precioPie);
  const costo = suma(Object.keys(e.cant).map((id) => num(e.cant[id]) * num(e.precio[id])));
  const v: Record<string, string> = {
    losas: dos(yardas), zapatas: dos(footing), demos: dos(pies), demolicion: dinero(demolicion),
    eConcreto: dos(yardas), eFooting: dos(footing), eVarilla4: dos(varilla),
    area: dos(area), precio: dinero(precio), subtotal: dinero(precio + demolicion), costo: `− ${dinero(costo)}`, ganancia: dinero(precio + demolicion - costo),
  };
  for (const tipo of ['losas', 'zapatas', 'demos'] as const) e[tipo].forEach((m, i) => { v[`${tipo}${i}`] = dos(medida(tipo, m)); });
  for (const id of Object.keys(e.cant)) v[`m-${id}`] = dinero(num(e.cant[id]) * num(e.precio[id]));
  return { v, total: precio + demolicion, costo };
}

const campo = (texto: string, clave: string, valor: string, tipo = 'number') =>
  `<label class="o-campo"><span>${texto}</span><input data-campo="${clave}" value="${esc(valor)}" ${tipo === 'number' ? 'type="number" inputmode="decimal" min="0" step="any" placeholder="0"' : `type="text" maxlength="28" autocomplete="off" placeholder="${esc(tipo)}"`}></label>`;
const tarjeta = (titulo: string, cuerpo: string, clase = '') => `<section class="o-tarjeta ${clase}"><h4>${titulo}</h4>${cuerpo}</section>`;
const resultado = (texto: string, clave: string, v: Record<string, string>, acento = false) =>
  `<p class="o-res${acento ? ' o-res-acento' : ''}"><span>${texto}</span><b data-v="${clave}">${v[clave]}</b></p>`;

export function vistaCalc(t: TextosObra, e: Estado): string {
  const { v } = valores(e);
  const bloque = (tipo: Tipo, titulo: string, unidad: string, total: string, extra = '') =>
    tarjeta(titulo, e[tipo].map((m, i) =>
      `<div class="o-sector"><p><span>${t.seccion} ${i + 1}${i ? ` <button type="button" data-quitar="${tipo}.${i}">${t.quitar}</button>` : ''}</span><b><i data-v="${tipo}${i}">${v[`${tipo}${i}`]}</i> ${unidad}</b></p>
       <div class="o-tres">${campo(t.largo, `${tipo}.${i}.0`, m[0])}${campo(tipo === 'zapatas' ? t.anchoIn : t.ancho, `${tipo}.${i}.1`, m[1])}${campo(t.grosor, `${tipo}.${i}.2`, m[2])}</div></div>`).join('') +
      `<button type="button" class="o-gris" data-agregar="${tipo}">${t.agregar}</button>${resultado(total, tipo, v)}${extra}`);
  const filas = [['c3000', 'eConcreto'], ['footing', 'eFooting'], ['varilla4', 'eVarilla4']] as const;
  return (
    bloque('losas', t.concreto, 'yd³', t.totalYardas) +
    bloque('zapatas', t.footing, 'yd³', t.totalYardas) +
    bloque('demos', t.demolicion, 'sq ft', t.totalPies, campo(t.precioPie, 'precioDemo', e.precioDemo) + resultado(t.precioDemo, 'demolicion', v, true)) +
    tarjeta(t.estimados, `<p class="o-guia">${t.guia}</p><dl class="o-lista">${filas.map(([k, c]) => `<div><dt>${k === 'footing' ? 'Footing' : t[k]}</dt><dd data-v="${c}">${v[c]}</dd></div>`).join('')}</dl><div class="o-lado">${campo(t.espaciado, 'espaciado', e.espaciado)}</div>`) +
    tarjeta(t.porPie, `<div class="o-dos"><p class="o-campo"><span>${t.area}</span><output data-v="area">${v.area}</output><small>${t.sumaAreas}</small></p>${campo(t.precioPie, 'precioPie', e.precioPie)}</div>${resultado(t.precioArea, 'precio', v, true)}`) +
    tarjeta(t.materiales, `<p class="o-guia">${t.ayudaMat}</p>` + GRUPOS.map((g) =>
      `<div class="o-mat"><p class="o-mat-t">${t[g.id]}</p><p class="o-mat-c"><span></span><span>${t.cant}</span><span>${t.unidad}</span><span>${t.total}</span></p>${g.items.map(([id]) =>
        `<div class="o-mat-f"><span>${t[id]}</span><input class="o-cant" type="number" inputmode="decimal" min="0" placeholder="0" aria-label="${t[id]}: ${t.cant}" data-campo="cant.${id}" value="${e.cant[id]}"><input type="number" inputmode="decimal" min="0" aria-label="${t[id]}: ${t.unidad}" data-campo="precio.${id}" value="${e.precio[id]}"><b data-v="m-${id}">${v[`m-${id}`]}</b></div>`).join('')}</div>`).join('')) +
    tarjeta(t.cliente, campo(t.trabajo, 'trabajo', e.trabajo, t.trabajoEj) + campo(t.nombre, 'cliente', e.cliente, t.nombreEj)) +
    tarjeta(t.totales, `<dl class="o-lista o-tot"><div><dt>${t.precioArea}</dt><dd data-v="precio">${v.precio}</dd></div><div><dt>${t.precioDemo}</dt><dd data-v="demolicion">${v.demolicion}</dd></div><div class="o-fuerte"><dt>${t.subtotal}</dt><dd data-v="subtotal">${v.subtotal}</dd></div><div><dt>${t.costoMat}</dt><dd data-v="costo">${v.costo}</dd></div><div class="o-verde"><dt>${t.ganancia}</dt><dd data-v="ganancia">${v.ganancia}</dd></div></dl>
      <div class="o-dos"><button type="button" class="o-gris" data-accion="limpiar">${t.limpiar}</button><button type="button" class="o-acento" data-accion="guardar">${t.guardar}</button></div><p class="o-nota">${t.nota}</p>`, 'o-borde')
  );
}

export const filaCotizacion = (t: TextosObra, c: Cotizacion) =>
  `<button type="button" class="o-fila" data-abrir="${c.id}"><span><b>${esc(c.cliente)}</b>${esc(c.trabajo)}</span><span><b>${dinero(c.total)}</b><i class="${c.firmada ? 'ok' : ''}">${c.firmada ? t.firmada : t.pendiente}</i></span></button>`;

export const vistaCotizaciones = (t: TextosObra, lista: Cotizacion[]) =>
  tarjeta(t.cotizaciones, `<input type="search" class="o-buscar" data-buscar aria-label="${t.buscar}" placeholder="${t.buscar}"><div data-lista>${lista.map((c) => filaCotizacion(t, c)).join('')}</div>`);

export const vistaFactura = (t: TextosObra, c: Cotizacion, fecha: string) =>
  `<article class="o-papel"><header><p><b>${t.marca}</b>${t.giro}</p><p><b>${t.factura}</b>#${String(c.id).padStart(4, '0')}<br>${fecha}</p></header>
  <p class="o-papel-c"><small>${t.para}</small><b>${esc(c.cliente)}</b></p>
  <p class="o-papel-d"><small>${t.descripcion}</small>${esc(c.trabajo)}</p><ul>${t.items.map((i) => `<li>${i}</li>`).join('')}</ul>
  <dl><div><dt>Total</dt><dd>${dinero(c.total)}</dd></div><div><dt>${t.pagado}</dt><dd>${dinero(c.pagado)}</dd></div><div><dt>${t.saldo}</dt><dd>${dinero(c.total - c.pagado)}</dd></div></dl>
  <p class="o-firma"><small>${t.firmaCliente}</small>${c.firmada ? `<strong>✓ ${t.firmada}</strong>` : `<canvas role="img" aria-label="${t.firmaCliente}"></canvas><span data-pista>${t.firmaAqui}</span>`}</p></article>
  ${c.firmada ? '' : `<button type="button" class="o-gris" data-accion="borrar">${t.borrar}</button>`}
  <div class="o-dos"><button type="button" class="o-gris" data-ver="cotizaciones">${t.volver}</button>${c.firmada ? '' : `<button type="button" class="o-acento" data-accion="confirmar">${t.confirmar}</button>`}</div>`;

export function vistaFinanzas(t: TextosObra, lista: Cotizacion[]) {
  const f = lista.filter((c) => c.firmada);
  const cobrado = suma(f.map((c) => c.pagado));
  return (
    tarjeta(t.finanzas, `<dl class="o-lista o-tot"><div><dt>${t.cobrado}</dt><dd>${dinero(cobrado)}</dd></div><div><dt>${t.porCobrar}</dt><dd>${dinero(suma(f.map((c) => c.total - c.pagado)))}</dd></div><div class="o-verde"><dt>${t.neta}</dt><dd>${dinero(suma(f.map((c) => c.total - c.costo)))}</dd></div></dl>`) +
    tarjeta(t.trabajos, f.map((c) => `<div class="o-obra"><p><b>${esc(c.cliente)}</b><b>${dinero(c.total)}</b></p><p>${esc(c.trabajo)}</p><div class="o-avance"><span style="width:${Math.round((c.pagado / c.total) * 100)}%"></span></div>${c.pagado < c.total ? `<button type="button" class="o-gris" data-pagar="${c.id}">${t.cobrarTodo}</button>` : ''}</div>`).join(''))
  );
}

export function vistaTrafico(t: TextosObra) {
  const dias = [9, 12, 8, 14, 17, 11, 7, 13, 16, 15, 21, 19, 12, 10, 18, 22, 20, 25, 23, 16, 14, 24, 27, 26, 31, 29, 21, 33];
  const barra = (n: string, p: number) => `<div class="o-origen"><p><span>${n}</span><b>${p}%</b></p><div class="o-avance"><span style="width:${p}%"></span></div></div>`;
  return (
    tarjeta(t.visitas, `<p class="o-guia">${t.ultimos}</p><p class="o-grande">${suma(dias)}</p><div class="o-barras">${dias.map((d, i) => `<span style="height:${d * 3}%;--i:${i}"></span>`).join('')}</div>`) +
    `<div class="o-dos o-datos">${tarjeta(t.llamadas, '<p class="o-grande">38</p>')}${tarjeta(t.solicitudes, '<p class="o-grande">17</p>')}</div>` +
    tarjeta(t.origen, barra(t.google, 62) + barra(t.facebook, 23) + barra(t.directo, 15))
  );
}
