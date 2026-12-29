/** Demo de concreto en el navegador. No se guarda ni se envía nada. */
import type { TextosObra } from '../i18n/demos';
import {
  filaCotizacion, nuevoEstado, valores, vistaCalc, vistaCotizaciones, vistaFactura, vistaFinanzas, vistaTrafico,
  type Cotizacion, type Tipo,
} from './demo-obra-vistas';

const tel = document.querySelector<HTMLElement>('#demoObra')!;
const pantalla = tel.querySelector<HTMLElement>('.o-pantalla')!;
const aviso = tel.querySelector<HTMLElement>('.o-aviso')!;
const t = JSON.parse(tel.querySelector('script')!.textContent!) as TextosObra;

let e = nuevoEstado();
let abierta: Cotizacion | undefined;
let firmado = false;
let reloj = 0;
const lista: Cotizacion[] = [
  { id: 14, cliente: 'M. Carter', trabajo: t.trabajoEj, total: 8640, costo: 4980, pagado: 0, firmada: false },
  { id: 13, cliente: 'Oak Ridge LLC', trabajo: t.demolicion, total: 12450, costo: 7310, pagado: 6225, firmada: true },
  { id: 12, cliente: 'J. Ramirez', trabajo: t.nuevoTrabajo, total: 6300, costo: 3870, pagado: 6300, firmada: true },
];

function pintar(html: string, seccion: string) {
  pantalla.innerHTML = html;
  pantalla.scrollTop = 0;
  pantalla.classList.remove('entra');
  void pantalla.offsetWidth;
  pantalla.classList.add('entra');
  tel.querySelectorAll<HTMLElement>('nav [data-ver]').forEach((b) => {
    if (b.dataset.ver === seccion) b.setAttribute('aria-current', 'true');
    else b.removeAttribute('aria-current');
  });
}
function ver(seccion: string) {
  if (seccion === 'calc') pintar(vistaCalc(t, e), seccion);
  if (seccion === 'cotizaciones') pintar(vistaCotizaciones(t, lista), seccion);
  if (seccion === 'finanzas') pintar(vistaFinanzas(t, lista), seccion);
  if (seccion === 'trafico') pintar(vistaTrafico(t), seccion);
}
function avisar(texto: string) {
  aviso.textContent = texto;
  aviso.classList.add('is-on');
  clearTimeout(reloj);
  reloj = window.setTimeout(() => aviso.classList.remove('is-on'), 2200);
}
function numeros() {
  const { v } = valores(e);
  pantalla.querySelectorAll<HTMLElement>('[data-v]').forEach((el) => { el.textContent = v[el.dataset.v!] ?? ''; });
}
/** Vuelve a dibujar el cálculo sin perder el lugar donde estaba la persona. */
function redibujar() {
  const y = pantalla.scrollTop;
  pantalla.innerHTML = vistaCalc(t, e);
  pantalla.scrollTop = y;
}

pantalla.addEventListener('input', (ev) => {
  const el = ev.target as HTMLInputElement;
  if (el.matches('[data-buscar]')) {
    const q = el.value.trim().toLowerCase();
    const hallados = lista.filter((c) => `${c.cliente} ${c.trabajo}`.toLowerCase().includes(q));
    pantalla.querySelector('[data-lista]')!.innerHTML = hallados.map((c) => filaCotizacion(t, c)).join('') || `<p class="o-vacio">${t.sinResultados}</p>`;
    return;
  }
  const [grupo, a, b] = (el.dataset.campo ?? '').split('.');
  if (grupo === 'losas' || grupo === 'zapatas' || grupo === 'demos') e[grupo][Number(a)]![Number(b)] = el.value;
  else if (grupo === 'cant' || grupo === 'precio') e[grupo][a!] = el.value;
  else if (grupo === 'precioDemo' || grupo === 'precioPie' || grupo === 'espaciado' || grupo === 'trabajo' || grupo === 'cliente') e[grupo] = el.value;
  numeros();
});
pantalla.addEventListener('focusin', (ev) => {
  const el = ev.target as HTMLInputElement;
  if (el.type === 'number') el.select();
});

tel.addEventListener('click', (ev) => {
  const b = (ev.target as Element).closest<HTMLElement>('button');
  if (!b) return;
  const d = b.dataset;
  if (d.ver) ver(d.ver);
  else if ('tema' in d) tel.classList.toggle('claro');
  else if (d.agregar) {
    e[d.agregar as Tipo].push(['', '', d.agregar === 'zapatas' ? '12' : '4']);
    redibujar();
  } else if (d.quitar) {
    const [tipo, i] = d.quitar.split('.');
    e[tipo as Tipo].splice(Number(i), 1);
    redibujar();
  } else if (d.abrir) {
    abierta = lista.find((c) => c.id === Number(d.abrir));
    if (abierta) abrirFactura(abierta);
  } else if (d.pagar) {
    const c = lista.find((x) => x.id === Number(d.pagar));
    if (c) c.pagado = c.total;
    ver('finanzas');
  } else if (d.accion === 'limpiar') {
    e = nuevoEstado();
    ver('calc');
  } else if (d.accion === 'guardar') {
    const { total, costo } = valores(e);
    lista.unshift({ id: lista[0]!.id + 1, cliente: e.cliente.trim() || t.clienteNuevo, trabajo: e.trabajo.trim() || t.nuevoTrabajo, total, costo, pagado: 0, firmada: false });
    ver('cotizaciones');
    avisar(t.guardada);
  } else if (d.accion === 'borrar' && abierta) abrirFactura(abierta, pantalla.scrollTop);
  else if (d.accion === 'confirmar' && abierta) {
    if (!firmado) return avisar(t.faltaFirma);
    abierta.firmada = true;
    abierta.pagado = Math.round(abierta.total / 2); // anticipo de la mitad
    ver('finanzas');
    avisar(t.confirmada);
  }
});

function abrirFactura(c: Cotizacion, y = 0) {
  pintar(vistaFactura(t, c, new Date().toLocaleDateString(document.documentElement.lang === 'es' ? 'es-US' : 'en-US')), 'cotizaciones');
  pantalla.scrollTop = y;
  firmado = false;
  const lienzo = pantalla.querySelector('canvas');
  if (!lienzo) return;
  const dpr = Math.min(2, devicePixelRatio || 1);
  lienzo.width = lienzo.clientWidth * dpr;
  lienzo.height = lienzo.clientHeight * dpr;
  const pincel = lienzo.getContext('2d')!;
  pincel.scale(dpr, dpr);
  pincel.lineWidth = 2.4;
  pincel.lineCap = pincel.lineJoin = 'round';
  pincel.strokeStyle = '#1b2a6b';
  let trazando = false;
  const punto = (ev: PointerEvent) => {
    const r = lienzo.getBoundingClientRect();
    return [ev.clientX - r.left, ev.clientY - r.top] as const;
  };
  lienzo.addEventListener('pointerdown', (ev) => {
    trazando = true;
    lienzo.setPointerCapture(ev.pointerId);
    pincel.beginPath();
    pincel.moveTo(...punto(ev));
  });
  lienzo.addEventListener('pointermove', (ev) => {
    if (!trazando) return;
    pincel.lineTo(...punto(ev));
    pincel.stroke();
    firmado = true;
    pantalla.querySelector('[data-pista]')?.remove();
  });
  for (const fin of ['pointerup', 'pointercancel'] as const) lienzo.addEventListener(fin, () => { trazando = false; });
}

ver('calc');
