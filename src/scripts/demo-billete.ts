/** Demo de Billete HN en el navegador. No se guarda ni se envía nada. */
import type { Idioma } from '../config';
import type { TextosBillete } from '../i18n/demos';
import { movimientos, vistaInicio, vistaMovs, vistaNuevo, type Cat, type Tipo } from './demo-billete-vistas';

const tel = document.querySelector<HTMLElement>('#demoBillete')!;
const pantalla = tel.querySelector<HTMLElement>('.b-pantalla')!;
const aviso = tel.querySelector<HTMLElement>('.o-aviso')!;
const t = JSON.parse(tel.querySelector('script')!.textContent!) as TextosBillete;
const idioma: Idioma = document.documentElement.lang === 'es' ? 'es' : 'en';

const movs = movimientos(t);
let siguiente = movs.length + 1;
let tipo: Tipo = 'gasto';
let reloj = 0;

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
const ver = (seccion: string) => pintar(seccion === 'movs' ? vistaMovs(t, movs) : vistaInicio(t, movs, idioma), seccion);

function avisar(texto: string) {
  aviso.textContent = texto;
  aviso.classList.add('is-on');
  clearTimeout(reloj);
  reloj = window.setTimeout(() => aviso.classList.remove('is-on'), 2200);
}

function guardar() {
  const monto = Math.min(1e7, Math.round(parseFloat(pantalla.querySelector<HTMLInputElement>('[data-monto]')!.value) * 100) / 100);
  if (!(monto > 0)) {
    pantalla.querySelector<HTMLElement>('.b-error')!.hidden = false;
    return;
  }
  const cat = pantalla.querySelector<HTMLElement>('[data-cat][aria-pressed="true"]')!.dataset.cat as Cat;
  movs.unshift({ id: siguiente++, cat, monto, nota: pantalla.querySelector<HTMLInputElement>('[data-nota]')!.value.trim() });
  ver('inicio');
  avisar(tipo === 'gasto' ? t.guardadoGasto : t.guardadoIngreso);
}

tel.addEventListener('click', (ev) => {
  const b = (ev.target as Element).closest<HTMLElement>('button');
  if (!b) return;
  const d = b.dataset;
  if (d.ver) ver(d.ver);
  else if (d.nuevo) {
    tipo = d.nuevo as Tipo;
    pintar(vistaNuevo(t, tipo), '');
    // Sin mover la página: el teléfono puede estar a medio ver
    pantalla.querySelector<HTMLInputElement>('[data-monto]')!.focus({ preventScroll: true });
  } else if (d.cat) pantalla.querySelectorAll('[data-cat]').forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
  else if ('guardar' in d) guardar();
  else if (d.borrar) {
    movs.splice(movs.findIndex((m) => m.id === Number(d.borrar)), 1);
    const y = pantalla.scrollTop;
    pantalla.innerHTML = vistaMovs(t, movs);
    pantalla.scrollTop = y;
    avisar(t.borrado);
  }
});
pantalla.addEventListener('keydown', (ev) => {
  if (ev.key === 'Enter' && (ev.target as Element).matches('input')) guardar();
});

ver('inicio');
