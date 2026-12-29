/** Video de la portada: se carga aparte de la página, se puede pausar y descansa cuando no se ve. */
const fondo = document.querySelector<HTMLElement>('#fondo')!;
const video = fondo.querySelector('video')!;
const boton = document.querySelector<HTMLButtonElement>('#videoToggle')!;
const reducir = matchMedia('(prefers-reduced-motion: reduce)');
const conexion = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
let pausado = false;
let visible = true;

function aplicar() {
  if (pausado || !visible || document.hidden) return video.pause();
  // Si el navegador no deja reproducir, queda la imagen fija
  video.play().catch(() => { boton.hidden = true; });
}

/** `opacidad` la decide el scroll: 1 arriba, 0 cuando ya solo se ve el valle. */
export function mostrarVideo(opacidad: number) {
  fondo.style.opacity = boton.style.opacity = opacidad.toFixed(3);
  const ahora = opacidad > 0;
  if (ahora === visible) return;
  visible = ahora;
  fondo.style.visibility = boton.style.visibility = ahora ? '' : 'hidden';
  if (video.src) aplicar();
}

fondo.classList.add('is-fija');

// Con movimiento reducido o ahorro de datos se queda la imagen
if (!reducir.matches && !conexion?.saveData) {
  const cargar = () => {
    video.src = (matchMedia('(max-aspect-ratio: 4/5)').matches ? video.dataset.angosto : video.dataset.ancho)!;
    video.addEventListener('playing', () => { video.classList.add('is-on'); boton.hidden = false; }, { once: true });
    aplicar();
  };
  if (document.readyState === 'complete') cargar();
  else addEventListener('load', cargar, { once: true });
  document.addEventListener('visibilitychange', () => video.src && aplicar());
  boton.addEventListener('click', () => {
    pausado = !pausado;
    boton.setAttribute('aria-pressed', String(pausado));
    aplicar();
  });
}
