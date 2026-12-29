/**
 * Escenas isométricas de los servicios (SVG generado al compilar).
 * Ejes: x hacia abajo-derecha, y hacia abajo-izquierda, z hacia arriba.
 * Clases animadas en global.css: sube, flota, y las propias de cada escena.
 */
const C = 0.866;
const X0 = 240;
const Y0 = 236;
const n = (v: number) => Number(v.toFixed(1));
const px = (x: number, y: number) => n(X0 + (x - y) * C);
const py = (x: number, y: number, z = 0) => n(Y0 + (x + y) / 2 - z);
const p = (x: number, y: number, z = 0) => `${px(x, y)} ${py(x, y, z)}`;

type Tono = readonly [arriba: string, izquierda: string, derecha: string];
const NOCHE: Tono = ['#173a80', '#0d2456', '#091a40'];
const AZUL: Tono = ['#4b8dff', '#1a63e0', '#1249ab'];
const CIELO: Tono = ['#cfe4ff', '#8ec1ff', '#5f9bea'];
const BLANCO: Tono = ['#ffffff', '#dfeaf8', '#b9cdea'];
const AMBAR: Tono = ['#ffd98a', '#ffb52e', '#d98a0b'];
const VERDE = '#1fae6b';

const poli = (color: string, ...pts: string[]) => `<path fill="${color}" d="M${pts.join('L')}Z"/>`;

/** Caja con esquina en (x, y, z). */
function caja(x: number, y: number, z: number, w: number, d: number, h: number, [a, i, r]: Tono) {
  return (
    poli(i, p(x, y + d, z + h), p(x + w, y + d, z + h), p(x + w, y + d, z), p(x, y + d, z)) +
    poli(r, p(x + w, y, z + h), p(x + w, y + d, z + h), p(x + w, y + d, z), p(x + w, y, z)) +
    poli(a, p(x, y, z + h), p(x + w, y, z + h), p(x + w, y + d, z + h), p(x, y + d, z + h))
  );
}
/** Dibujo plano sobre una cara vertical que mira al frente (ancho sobre el eje x). */
const frente = (x: number, y: number, z: number, dibujo: string) =>
  `<g transform="matrix(${C} .5 0 1 ${px(x, y)} ${py(x, y, z)})">${dibujo}</g>`;
/** Dibujo plano acostado. */
const suelo = (x: number, y: number, z: number, dibujo: string) =>
  `<g transform="matrix(${C} .5 -${C} .5 ${px(x, y)} ${py(x, y, z)})">${dibujo}</g>`;
/** Pantalla de pie, con grosor. */
const pantalla = (x: number, y: number, z: number, w: number, h: number, dibujo: string, tono: Tono = BLANCO) =>
  caja(x, y - 7, z, w, 7, h, tono) + frente(x, y, z + h, dibujo);

const r = (x: number, y: number, w: number, h: number, color: string, rx = 3, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}" ${extra}/>`;
const o = (x: number, y: number, radio: number, color: string) => `<circle cx="${x}" cy="${y}" r="${radio}" fill="${color}"/>`;
const linea = (d: string, color: string, grosor: number, extra = '') =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${grosor}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const visto = (x: number, y: number, radio: number, color = VERDE) =>
  o(x, y, radio, color) + linea(`M${x - radio * 0.45} ${y}l${radio * 0.32} ${radio * 0.35} ${radio * 0.58}-${radio * 0.68}`, '#fff', radio * 0.24);

const sube = (i: number, s: string, clase = '') => `<g class="sube ${clase}" style="--i:${i}">${s}</g>`;
const flota = (i: number, s: string) => sube(i, `<g class="flota" style="--i:${i}">${s}</g>`);
const base = caja(-120, -120, -16, 240, 240, 16, NOCHE) + suelo(-120, -120, 0, r(10, 10, 220, 220, 'none', 8, 'stroke="#2c5bb5" stroke-width="1.5"'));

/* ---------- Sitio web: la página se arma y llega una solicitud ---------- */
const web =
  base +
  sube(0, pantalla(-98, -46, 0, 196, 150,
    r(0, 0, 196, 20, '#0b1f47', 0) + o(11, 10, 3, '#ffb52e') + o(21, 10, 3, '#8ec1ff') + r(120, 6, 64, 8, '#2c4a86', 4) +
    r(0, 20, 196, 74, '#1a63e0', 0) +
    `<g class="pieza" style="--i:2">${r(14, 34, 92, 9, '#fff')}${r(14, 48, 70, 9, '#fff')}</g>` +
    `<g class="pieza" style="--i:3">${r(14, 68, 52, 16, '#ffb52e', 4)}</g>` +
    `<g class="pieza" style="--i:4">${r(122, 32, 60, 50, '#cfe4ff', 4)}<path d="M122 78l20-24 14 15 9-9 17 18v4h-60z" fill="#4b8dff"/></g>` +
    [0, 1, 2].map((i) => `<g class="pieza" style="--i:${5 + i}">${r(14 + i * 58, 104, 50, 34, '#eaf2fd', 4)}${r(20 + i * 58, 112, 26, 5, '#1a63e0')}${r(20 + i * 58, 122, 36, 4, '#a9c3ea')}</g>`).join(''))) +
  flota(8, pantalla(-6, 72, 16, 112, 62,
    r(0, 0, 112, 62, '#fff', 4) + o(18, 20, 10, '#8ec1ff') + r(34, 12, 46, 6, '#0b1f47') + r(34, 23, 62, 5, '#a9c3ea') + r(10, 40, 60, 12, '#1a63e0', 3) + visto(94, 46, 9), AMBAR));

/* ---------- Tienda: local con toldo, paquetes y pago aprobado ---------- */
const toldo = Array.from({ length: 8 }, (_, i) => {
  const a = -84 + i * 19;
  const color = i % 2 ? '#fff' : '#1a63e0';
  return poli(color, p(a, 24, 104), p(a + 19, 24, 104), p(a + 19, 52, 78), p(a, 52, 78)) + poli(i % 2 ? '#dfeaf8' : '#1249ab', p(a, 52, 78), p(a + 19, 52, 78), p(a + 19, 52, 68), p(a, 52, 68));
}).join('');
const paquete = (x: number, y: number, z: number, l: number) =>
  caja(x, y, z, l, l, l * 0.8, AMBAR) + suelo(x, y, z + l * 0.8, r(l * 0.42, 0, l * 0.16, l, '#fff', 0));
const tienda =
  base +
  sube(0, caja(-84, -76, 0, 152, 100, 118, CIELO) + frente(-84, 24, 118, r(12, 54, 84, 46, '#0b1f47', 3) + r(16, 58, 76, 38, '#1c4a9f', 2) + r(106, 50, 34, 68, '#0b1f47', 2) + o(134, 86, 2.5, '#ffb52e') +
    r(24, 76, 14, 20, '#ffb52e', 2) + r(46, 68, 16, 28, '#8ec1ff', 2) + r(70, 80, 14, 16, '#fff', 2)) + caja(-90, -82, 118, 164, 112, 8, AZUL)) +
  sube(2, toldo) +
  sube(4, paquete(54, 66, 0, 36), 'cae') + sube(5, paquete(14, 80, 0, 28), 'cae') + sube(6, paquete(58, 70, 29, 25), 'cae') +
  flota(8, pantalla(-96, 92, 22, 84, 52, r(0, 0, 84, 52, '#0b1f47', 4) + r(0, 10, 84, 9, '#4b8dff', 0) + r(9, 32, 30, 6, '#8ec1ff') + visto(68, 37, 9), AZUL));

/* ---------- Sistema: los trabajos avanzan por el tablero ---------- */
const ficha = (x: number, y: number, color: string) => r(x, y, 48, 26, '#fff', 4) + r(x, y, 5, 26, color, 2) + r(x + 11, y + 7, 28, 4, '#0b1f47') + r(x + 11, y + 15, 20, 4, '#a9c3ea');
const sistema =
  base +
  sube(0, pantalla(-104, -18, 0, 208, 156,
    r(0, 0, 208, 156, '#0b1f47', 3) + r(10, 9, 60, 7, '#fff') + o(192, 13, 6, '#ffb52e') +
    ['#8ec1ff', '#ffb52e', VERDE].map((c, i) => r(10 + i * 64, 26, 58, 120, '#16336f', 4) + r(16 + i * 64, 32, 24, 5, c)).join('') +
    ficha(15, 74, '#8ec1ff') + ficha(15, 106, '#8ec1ff') + ficha(79, 74, '#ffb52e') + ficha(143, 74, VERDE) + ficha(143, 106, VERDE) +
    `<g class="viaja">${ficha(15, 43, '#ffb52e')}</g>`, AZUL)) +
  sube(3, caja(-92, 58, 0, 40, 40, 26, AZUL) + suelo(-92, 58, 26, linea('M10 20l7 8 14-16', '#fff', 5))) +
  sube(4, caja(-24, 58, 0, 40, 40, 40, CIELO) + suelo(-24, 58, 40, r(9, 9, 22, 5, '#1a63e0') + r(9, 18, 22, 5, '#1a63e0') + r(9, 27, 14, 5, '#1a63e0'))) +
  sube(5, caja(44, 58, 0, 40, 40, 54, AMBAR) + suelo(44, 58, 54, o(20, 20, 12, '#fff') + linea('M20 13v7l5 4', '#0b1f47', 3)));

/* ---------- SaaS: un sistema, muchos negocios ---------- */
const local = (x: number, y: number, t: Tono, h: number) =>
  caja(x, y, 0, 44, 44, h, t) + frente(x, y + 44, h, r(0, 0, 44, 7, '#0b1f47', 0) + r(6, h - 21, 13, 21, '#0b1f47', 1) + r(24, h - 21, 14, 12, '#0b1f47', 1));
const cables = [[-88, -88], [66, -88], [-88, 66], [66, 66]]
  .map(([x, y], i) => suelo(-120, -120, 1, linea(`M${x! + 142} ${y! + 142}L120 120`, '#4b8dff', 4) + linea(`M${x! + 142} ${y! + 142}L120 120`, '#ffd98a', 6, `class="pulso" style="--i:${i}" pathLength="100"`)))
  .join('');
const saas =
  base + cables + sube(1, local(-110, -110, BLANCO, 40)) + sube(2, local(66, -110, AMBAR, 34)) + sube(3, local(-110, 66, CIELO, 34)) +
  sube(4, [0, 1, 2].map((i) => `<g class="piso" style="--i:${i}">${caja(-36, -36, i * 34, 72, 72, 24, i === 1 ? BLANCO : AZUL)}${frente(-36, 36, i * 34 + 24, o(12, 12, 4, i === 1 ? VERDE : '#ffd98a') + r(24, 9, 38, 6, i === 1 ? '#1a63e0' : '#fff'))}</g>`).join('')) +
  sube(5, local(66, 66, BLANCO, 40));

/* ---------- Apps: el teléfono, separado en capas ---------- */
const tel = (d: string, fondo: string, extra = '') => r(0, 0, 100, 182, fondo, 15, extra) + d;
const apps =
  base + '<g transform="translate(14 34)">' +
  sube(0, frente(-70, -50, 186, tel('', '#1249ab')) + frente(-74, -44, 186, tel(r(6, 6, 88, 170, '#0b1f47', 10), '#4b8dff'))) +
  sube(2, `<g class="capa" style="--i:1">${frente(-58, 4, 186, tel(r(12, 18, 44, 8, '#0b1f47') + o(82, 22, 8, '#ffb52e') + r(12, 40, 76, 48, '#1a63e0', 8) + r(22, 52, 34, 6, '#fff') + r(22, 64, 48, 10, '#fff') + r(12, 98, 35, 34, '#cfe4ff', 7) + r(53, 98, 35, 34, '#ffe3a8', 7) + r(12, 142, 76, 26, '#0b1f47', 8), '#fff', 'opacity=".96"'))}</g>`) +
  sube(4, `<g class="capa" style="--i:2">${frente(-30, 62, 150, r(0, 0, 116, 40, '#0b1f47', 10, 'stroke="#4b8dff" stroke-width="2"') + r(9, 9, 22, 22, '#ffb52e', 6) + r(40, 11, 44, 6, '#fff') + r(40, 23, 64, 5, '#8ec1ff'))}${frente(-30, 62, 96, r(0, 0, 116, 40, '#fff', 10) + visto(21, 20, 11) + r(40, 11, 52, 6, '#0b1f47') + r(40, 23, 40, 5, '#a9c3ea'))}</g>`) + '</g>';

/* ---------- SEO y SEM: el negocio sube al primer lugar ---------- */
const resultado = (y: number, c1: string, c2: string, fondo: string) => r(14, y, 168, 26, fondo, 5) + r(22, y + 6, 70, 6, c1) + r(22, y + 16, 110, 4, c2);
const seo =
  base +
  sube(0, pantalla(-98, -20, 0, 196, 164,
    r(0, 0, 196, 164, '#fff', 3) + r(14, 14, 168, 22, '#eaf2fd', 11) + o(28, 25, 5, '#1a63e0') + r(40, 22, 70, 6, '#0b1f47') +
    `<g class="baja">${resultado(48, '#1a63e0', '#c3d5ef', '#f3f8ff')}${resultado(78, '#1a63e0', '#c3d5ef', '#f3f8ff')}${resultado(108, '#1a63e0', '#c3d5ef', '#f3f8ff')}</g>` +
    `<g class="gana">${resultado(48, '#0b1f47', '#a8700b', '#ffd98a')}<path d="M164 54l2.3 4.7 5.2.8-3.8 3.7.9 5.1-4.6-2.4-4.6 2.4.9-5.1-3.8-3.7 5.2-.8z" fill="#0b1f47"/></g>`, AZUL)) +
  flota(5, `<g transform="translate(${px(40, 78)} ${py(40, 78)})"><ellipse rx="26" ry="13" fill="#4b8dff" opacity=".5"/><path d="M0 0C-8-22-28-34-28-58a28 28 0 0 1 56 0C28-34 8-22 0 0z" fill="#ffb52e"/><path d="M0 0C8-22 28-34 28-58a28 28 0 0 0-28-28z" fill="#d98a0b"/><circle cy="-58" r="12" fill="#fff"/></g>`) +
  sube(3, caja(-84, 60, 0, 34, 34, 16, CIELO) + caja(-46, 60, 0, 34, 34, 32, AZUL));

/* ---------- Correo: sobres que llegan a la bandeja ---------- */
const sobre = (x: number, y: number, z: number, color = '#fff') =>
  frente(x, y, z, r(0, 0, 92, 60, color, 5) + '<path d="M0 60L38 30M92 60L54 30" stroke="#a9c3ea" stroke-width="3"/>' + '<path d="M3 1H89L49 35a5 5 0 0 1-6 0z" fill="#cfe4ff" stroke="#8ec1ff" stroke-width="2"/>');
const correo =
  base +
  sube(0, caja(-78, -34, 0, 156, 8, 70, AZUL) + caja(-78, -26, 0, 8, 88, 70, AZUL) + poli('#0d2456', p(-70, -26, 4), p(78, -26, 4), p(78, 62, 4), p(-70, 62, 4))) +
  `<g class="llega" style="--i:0">${sobre(-50, -6, 100)}</g><g class="llega" style="--i:1">${sobre(-42, 18, 88, '#ffe9bd')}</g><g class="llega" style="--i:2">${sobre(-34, 42, 76)}</g>` +
  sube(1, caja(70, -34, 0, 8, 104, 70, AZUL) + pantalla(-78, 70, 0, 156, 54, r(0, 0, 156, 54, '#1a63e0', 0) + r(14, 15, 128, 24, '#fff', 12) +
    '<text x="25" y="32" font-size="15" font-weight="700" fill="#1a63e0">@</text>' + r(44, 24, 50, 6, '#0b1f47') + r(98, 24, 30, 6, '#ffb52e'), AZUL)) +
  flota(6, `<g transform="translate(${px(92, -60)} ${py(92, -60, 120)})"><circle r="21" fill="#ffb52e"/><path d="M-9 1l6 7 12-14" fill="none" stroke="#0b1f47" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`);

/* ---------- Analítica: barras y línea que crecen ---------- */
const barras = [34, 52, 46, 78, 104];
const analitica =
  base +
  sube(0, pantalla(-104, -58, 0, 208, 146,
    r(0, 0, 208, 146, '#0b1f47', 3) + r(12, 12, 58, 7, '#fff') + r(12, 25, 38, 5, '#8ec1ff') +
    [50, 78, 106].map((y) => linea(`M12 ${y}H196`, '#1d3c7d', 1.5)).join('') +
    '<path class="area" d="M12 120L48 104 84 110 120 76 156 82 196 40V134H12z" fill="#1a63e0" opacity=".45"/>' +
    linea('M12 120L48 104 84 110 120 76 156 82 196 40', '#8ec1ff', 4, 'class="traza" pathLength="1"') + o(196, 40, 6, '#ffb52e'), AZUL)) +
  barras.map((h, i) => `<g class="crece" style="--i:${i};--h:${h}px">${caja(-100 + i * 41, 24, 0, 30, 30, h, i === 4 ? AMBAR : i % 2 ? AZUL : CIELO)}</g>`).join('') +
  sube(7, suelo(-100, 72, 1, r(0, 0, 60, 8, '#4b8dff', 4) + r(70, 0, 34, 8, '#8ec1ff', 4) + r(0, 16, 110, 8, '#2c5bb5', 4)));

/* ---------- ERP: módulos que encajan ---------- */
const modulo = (x: number, y: number, h: number, t: Tono, icono: string) => caja(x, y, 0, 84, 84, h, t) + suelo(x, y, h, icono);
const erp =
  base +
  suelo(-120, -120, 1, linea('M62 62H178V178H62Z', '#ffd98a', 5, 'class="pulso" pathLength="100"')) +
  sube(1, modulo(-98, -98, 70, AZUL, linea('M20 62V46M36 62V34M52 62V42M68 62V22', '#fff', 7)), 'cae') +
  sube(2, modulo(14, -98, 46, BLANCO, r(20, 20, 19, 19, '#1a63e0', 3) + r(45, 20, 19, 19, '#8ec1ff', 3) + r(20, 45, 19, 19, '#8ec1ff', 3) + r(45, 45, 19, 19, '#ffb52e', 3)), 'cae') +
  sube(3, modulo(-98, 14, 46, CIELO, o(42, 32, 12, '#0b1f47') + '<path d="M20 66a22 18 0 0 1 44 0z" fill="#0b1f47"/>'), 'cae') +
  sube(4, modulo(14, 14, 28, AMBAR, o(42, 42, 25, '#fff') + linea('M50 33c-3-5-16-5-16 2 0 9 17 5 17 14 0 8-15 7-18 1M42 25v34', '#0b1f47', 4)), 'cae');

export const ESCENAS = { s1: web, s2: tienda, s3: seo, s4: sistema, s5: apps, s6: correo, s7: analitica, s8: saas, s9: erp } as const;
