/**
 * Valle en 3D guiado por el scroll. WebGL2 directo, sin librerías.
 *
 * Para ajustar:
 *   CIELO   colores de noche, amanecer y día
 *   CAMARA  recorrido: [avance 0..1, altura, z, inclinación]
 */
import { mostrarVideo } from './video';
import { FS, FS_SKY, VS, VS_SKY } from './valle-glsl';

type Vec3 = [number, number, number];
type Paleta = [alto: Vec3, horizonte: Vec3, terreno: Vec3, lineas: Vec3];
type Parada = [avance: number, altura: number, z: number, inclinacion: number];

const paleta = (...c: [string, string, string, string]) => c.map(hex) as Paleta;
const NOCHE = paleta('#01040c', '#1b4aa3', '#071230', '#7fa9ff');
const AMANECER = paleta('#1a63e0', '#b5d6ff', '#1c4384', '#e3f0ff');
const DIA = paleta('#b4d1f2', '#e6f0fb', '#8fb3da', '#f5faff');

const CAMARA: Parada[] = [
  [0, 25, 16, 0.06],
  [0.3, 11, -36, -0.03],
  [0.55, 9, -85, 0.03],
  [0.85, 17, -120, -0.02],
  [1, 27, -140, -0.06],
];

function hex(h: string): Vec3 {
  return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as Vec3;
}
const limitar = (v: number) => Math.min(1, Math.max(0, v));
const suave = (v: number) => { const x = limitar(v); return x * x * (3 - 2 * x); };
const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;
/** Mismo trazo que river() en el sombreador. */
const rio = (z: number) => 9 * Math.sin(z * 0.035) + 4 * Math.sin(z * 0.013 + 1);

const raiz = document.documentElement;
const reducir = matchMedia('(prefers-reduced-motion: reduce)');
const uno = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const lienzo = uno<HTMLCanvasElement>('#valley');
const frase = uno('#craft');
const vuelo = uno('.flight');
const trabajo = uno('#work');
const palabraDev = uno('.craft-dev');
const palabraDes = uno('.craft-des');
const mas = uno('.craft-plus');

/* ---------- Escenas y scroll ---------- */
const m = { vh: 1, max: 1, fraseTop: 0, fraseFin: 0, nocheFin: 0, trabajoTop: 0, fija: false };

function medir() {
  const y = scrollY;
  const c = frase.getBoundingClientRect();
  m.vh = innerHeight;
  m.max = Math.max(1, raiz.scrollHeight - m.vh);
  m.fraseTop = c.top + y;
  m.fraseFin = c.bottom + y;
  m.nocheFin = vuelo.getBoundingClientRect().top + y;
  m.trabajoTop = trabajo.getBoundingClientRect().top + y;
  m.fija = !reducir.matches && c.height > m.vh * 1.5;
}

function moverPalabras(y: number) {
  const q = m.fija ? limitar((y - m.fraseTop + m.vh * 0.5) / (m.fraseFin - m.fraseTop - m.vh * 0.75)) : 1;
  const lejos = 1 - suave(q / 0.8);
  palabraDev.style.transform = `translate3d(${-70 * lejos}vw,0,0)`;
  palabraDes.style.transform = `translate3d(${90 * lejos}vw,0,0)`;
  mas.style.opacity = String(suave((q - 0.65) / 0.2));
}

/** 0 = noche, 1 = día. */
function luz(y: number) {
  const desde = m.nocheFin - m.vh * 0.4;
  const hasta = m.trabajoTop - m.vh * 0.75;
  return limitar((y - desde) / Math.max(1, hasta - desde));
}

function camara(p: number) {
  let i = 0;
  while (i < CAMARA.length - 2 && p > CAMARA[i + 1]![0]) i++;
  const a = CAMARA[i]!;
  const b = CAMARA[i + 1]!;
  const t = suave((p - a[0]) / (b[0] - a[0]));
  return { y: mezcla(a[1], b[1], t), z: mezcla(a[2], b[2], t), inclinacion: mezcla(a[3], b[3], t) };
}

function colores(t: number): Paleta {
  const [a, b, k] = t < 0.5 ? [NOCHE, AMANECER, suave(t * 2)] : [AMANECER, DIA, suave(t * 2 - 1)];
  return a.map((c, n) => c.map((v, ch) => mezcla(v, b[n]![ch]!, k))) as Paleta;
}

/* ---------- WebGL ---------- */
interface Malla {
  programa: WebGLProgram;
  vao: WebGLVertexArrayObject;
  u: Record<string, WebGLUniformLocation | null>;
}
const gl = lienzo.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'low-power' });

function crearMalla(gl: WebGL2RenderingContext, vs: string, fs: string, puntos: Float32Array<ArrayBuffer>, indices?: Uint32Array<ArrayBuffer>): Malla {
  const programa = gl.createProgram();
  for (const [tipo, fuente] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
    const s = gl.createShader(tipo);
    if (!s) throw new Error('Sin contexto WebGL');
    gl.shaderSource(s, fuente);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
    gl.attachShader(programa, s);
  }
  gl.bindAttribLocation(programa, 0, 'p');
  gl.linkProgram(programa);
  if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(programa) ?? 'programa');

  const u: Malla['u'] = {};
  for (let i = 0; i < gl.getProgramParameter(programa, gl.ACTIVE_UNIFORMS); i++) {
    const nombre = gl.getActiveUniform(programa, i)!.name;
    u[nombre] = gl.getUniformLocation(programa, nombre);
  }

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, puntos, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  if (indices) {
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  }
  return { programa, vao, u };
}

let cielo: Malla;
let terreno: Malla;
let triangulos = 0;

function construir(gl: WebGL2RenderingContext) {
  cielo = crearMalla(gl, VS_SKY, FS_SKY, new Float32Array([-1, -1, 3, -1, -1, 3]));

  const chica = Math.min(screen.width, screen.height) < 768;
  const nx = chica ? 130 : 220;
  const nz = chica ? 260 : 440;
  const puntos = new Float32Array((nx + 1) * (nz + 1) * 2);
  const indices = new Uint32Array(nx * nz * 6);
  let i = 0;
  let j = 0;
  for (let z = 0; z <= nz; z++) {
    for (let x = 0; x <= nx; x++) {
      puntos[i++] = (x / nx - 0.5) * 190;
      puntos[i++] = 20 - (z / nz) * 330;
      if (z === nz || x === nx) continue;
      const a = z * (nx + 1) + x;
      const b = a + nx + 1;
      indices.set([a, b, a + 1, a + 1, b, b + 1], j);
      j += 6;
    }
  }
  terreno = crearMalla(gl, VS, FS, puntos, indices);
  triangulos = indices.length;
  gl.enable(gl.DEPTH_TEST);
  gl.depthFunc(gl.LEQUAL);
}

function ajustar() {
  const dpr = Math.min(devicePixelRatio || 1, 1.75);
  const w = Math.round(lienzo.clientWidth * dpr);
  const h = Math.round(lienzo.clientHeight * dpr);
  if (lienzo.width !== w || lienzo.height !== h) {
    lienzo.width = w;
    lienzo.height = h;
  }
}

function dibujar(gl: WebGL2RenderingContext, y: number, revelado: number) {
  const cam = camara(reducir.matches ? 0 : limitar(y / m.max));
  const t = luz(y);
  const [alto, horizonte, suelo, lineas] = colores(t);
  const pos: Vec3 = [rio(cam.z) + raton.x * 1.6, cam.y - raton.y * 0.8, cam.z];

  const giro = Math.atan2(rio(cam.z - 34) - pos[0], 34) * 0.7;
  const cg = Math.cos(giro), sg = Math.sin(giro), ci = Math.cos(cam.inclinacion), si = Math.sin(cam.inclinacion);
  const frente: Vec3 = [sg * ci, si, -cg * ci];
  const derecha: Vec3 = [cg, 0, sg];
  const arriba: Vec3 = [-sg * si, ci, cg * si];
  const aspecto = lienzo.width / lienzo.height;
  const lente = aspecto < 1 ? 0.62 : 0.5;

  gl.viewport(0, 0, lienzo.width, lienzo.height);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  for (const { programa, vao, u } of [terreno, cielo]) {
    gl.useProgram(programa);
    gl.bindVertexArray(vao);
    gl.uniform3fv(u.uTop!, alto);
    gl.uniform3fv(u.uHor!, horizonte);
    gl.uniform3fv(u.uR!, derecha);
    gl.uniform3fv(u.uU!, arriba);
    gl.uniform3fv(u.uF!, frente);
    gl.uniform2f(u.uLens!, lente * aspecto, lente);
    if (programa === terreno.programa) {
      gl.uniform3fv(u.uCam!, pos);
      gl.uniform3fv(u.uGround!, suelo);
      gl.uniform3fv(u.uLine!, lineas);
      gl.uniform1f(u.uBuild!, suave(t));
      gl.uniform1f(u.uReveal!, revelado);
      gl.drawElements(gl.TRIANGLES, triangulos, gl.UNSIGNED_INT, 0);
    } else {
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }
}

/* ---------- Bucle: solo dibuja mientras algo se mueve ---------- */
const raton = { x: 0, y: 0 };
const meta = { x: 0, y: 0 };
let lista = false;
let enCola = false;
let ultimo = 0;
let actual = scrollY;
let revelado = 0;

function despertar() {
  if (enCola) return;
  enCola = true;
  ultimo = performance.now();
  requestAnimationFrame(cuadro);
}

function cuadro(ahora: number) {
  enCola = false;
  const dt = Math.min(0.05, Math.max(0.001, (ahora - ultimo) / 1000));
  ultimo = ahora;
  const destino = scrollY;
  const quieto = reducir.matches;
  const k = quieto ? 1 : 1 - Math.exp(-dt * 7);

  actual += (destino - actual) * k;
  if (Math.abs(destino - actual) < 0.3) actual = destino;
  raton.x += (meta.x - raton.x) * k * 0.5;
  raton.y += (meta.y - raton.y) * k * 0.5;
  revelado = quieto ? 1 : actual > m.vh * 0.08 ? Math.min(1, revelado + dt / 2.2) : revelado; // espera a que el video empiece a irse

  moverPalabras(actual);
  mostrarVideo(1 - suave((actual / m.vh - 0.08) / 0.72));
  raiz.classList.toggle('is-day', lista ? luz(actual) > 0.5 : destino > m.trabajoTop - m.vh * 0.15);
  raiz.classList.toggle('is-moved', destino > 40);
  if (lista && gl) dibujar(gl, actual, 1 - (1 - revelado) ** 2);

  const falta = Math.abs(raton.x - meta.x) + Math.abs(raton.y - meta.y);
  if (actual !== destino || (revelado < 1 && actual > m.vh * 0.08) || falta > 0.004) {
    enCola = true;
    requestAnimationFrame(cuadro);
  }
}

function iniciar() {
  try {
    if (!gl) throw new Error('WebGL2 no disponible');
    construir(gl);
    lista = true;
    raiz.classList.add('has-gl');
    ajustar();
  } catch (e) {
    lista = false;
    raiz.classList.remove('has-gl');
    console.warn('Valle 3D desactivado:', e);
  }
  medir();
  despertar();
}

function refrescar() {
  medir();
  if (lista) ajustar();
  despertar();
}

addEventListener('scroll', despertar, { passive: true });
addEventListener('resize', refrescar);
reducir.addEventListener('change', refrescar);
new ResizeObserver(refrescar).observe(document.body);

if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  addEventListener('pointermove', (e) => {
    if (reducir.matches) return;
    meta.x = (e.clientX / innerWidth) * 2 - 1;
    meta.y = (e.clientY / innerHeight) * 2 - 1;
    despertar();
  }, { passive: true });
}

lienzo.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  lista = false;
  raiz.classList.remove('has-gl');
  refrescar();
});
lienzo.addEventListener('webglcontextrestored', iniciar);

iniciar();
