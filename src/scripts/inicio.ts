/** Inicio: servicios, productos, proyectos y carrusel de clientes. */
const reducir = matchMedia('(prefers-reduced-motion: reduce)');
const uno = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/* ---------- Movimiento guiado por el scroll ---------- */
const servicios = [...document.querySelectorAll<HTMLElement>('.services-list li')];
const dibujos = [...document.querySelectorAll<SVGElement>('.stage svg')];
const proyectos = [...document.querySelectorAll<HTMLElement>('.project')];
const cuadricula = uno('.projects');
const telefonos = uno('.phones');
let activo = 0;
let pendiente = false;

function actualizar() {
  pendiente = false;
  const vh = innerHeight;
  const movil = innerWidth < 768;

  // Se enciende el servicio más cercano a la línea de lectura. En móvil el
  // dibujo ocupa la parte de arriba, así que la línea baja.
  const linea = vh * (movil ? 0.62 : 0.5);
  let mejor = 0;
  let menor = Infinity;
  servicios.forEach((li, i) => {
    const r = li.getBoundingClientRect();
    const distancia = Math.abs((r.top + r.bottom) / 2 - linea);
    if (distancia < menor) {
      menor = distancia;
      mejor = i;
    }
  });
  if (mejor !== activo) {
    for (const grupo of [servicios, dibujos]) {
      grupo[activo]?.classList.remove('is-on');
      grupo[mejor]?.classList.add('is-on');
    }
    activo = mejor;
  }

  // Proyectos: cada columna entra con su propio retraso
  const entrada = limitar((vh - cuadricula.getBoundingClientRect().top) / (vh * 0.75), 0, 1);
  proyectos.forEach((p, i) => {
    const sube = reducir.matches || movil ? 0 : (1 - entrada) * (40 + i * 90);
    p.style.setProperty('--rise', `${sube.toFixed(1)}px`);
  });

  // Productos: los dos teléfonos se cruzan al bajar
  const r = telefonos.getBoundingClientRect();
  const medio = reducir.matches ? 0 : limitar((r.top + r.height / 2 - vh / 2) / vh, -1, 1);
  // En el teléfono son pequeños: se mueven menos
  const paso = movil ? 0.3 : 1;
  telefonos.style.setProperty('--back', `${(medio * -50 * paso).toFixed(1)}px`);
  telefonos.style.setProperty('--front', `${(medio * 70 * paso).toFixed(1)}px`);
}

function pedir() {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(actualizar);
}
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', pedir);
actualizar();

/* ---------- Clientes: avanza solo y también se arrastra ---------- */
const VELOCIDAD = 45; // píxeles por segundo
const SEPARACION = 16; // igual que el margen de .rail li
const riel = uno('#clientsRail');
const lista = riel.querySelector('ul')!;
const boton = uno<HTMLButtonElement>('#clientsToggle');
const originales = [...lista.children] as HTMLElement[];
let vuelta = 0;
let pos = 0;
let ultimo = 0;
let cuadro = 0;
let visible = false;
let encima = false;
let enfocado = false;
let tocadoHasta = 0;
let pausado = false;

function preparar() {
  [...lista.children].slice(originales.length).forEach((c) => c.remove());
  boton.hidden = reducir.matches;
  vuelta = 0;
  if (!reducir.matches) {
    vuelta = originales.reduce((suma, li) => suma + li.offsetWidth + SEPARACION, 0);
    const copias = Math.ceil(riel.clientWidth / vuelta) + 1;
    for (let n = 0; n < copias; n++) {
      for (const li of originales) {
        const copia = li.cloneNode(true) as HTMLElement;
        copia.setAttribute('aria-hidden', 'true');
        copia.querySelector('a')?.setAttribute('tabindex', '-1');
        lista.appendChild(copia);
      }
    }
  }
  pos = riel.scrollLeft;
  andar();
}

function andar() {
  if (cuadro || !visible || !vuelta) return;
  ultimo = performance.now();
  cuadro = requestAnimationFrame(paso);
}

function paso(ahora: number) {
  cuadro = 0;
  if (!visible || !vuelta) return;
  const dt = Math.min(0.05, (ahora - ultimo) / 1000);
  ultimo = ahora;
  // Si la persona lo movió, se sigue desde donde lo dejó
  if (Math.abs(riel.scrollLeft - pos) > 2) pos = riel.scrollLeft;
  if (!pausado && !encima && !enfocado && ahora > tocadoHasta) {
    pos = (pos + VELOCIDAD * dt) % vuelta;
    riel.scrollLeft = pos;
  }
  cuadro = requestAnimationFrame(paso);
}

riel.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') encima = true; });
riel.addEventListener('pointerleave', () => { encima = false; });
riel.addEventListener('focusin', () => { enfocado = riel.matches(':focus-visible') || !!riel.querySelector(':focus-visible'); });
riel.addEventListener('focusout', () => { enfocado = false; });
for (const tipo of ['touchstart', 'touchmove', 'touchend'] as const) {
  riel.addEventListener(tipo, () => { tocadoHasta = performance.now() + 2500; }, { passive: true });
}
boton.addEventListener('click', () => {
  pausado = !pausado;
  boton.setAttribute('aria-pressed', String(pausado));
});
new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; andar(); }).observe(riel);
addEventListener('resize', preparar);
reducir.addEventListener('change', preparar);
preparar();

export {};
