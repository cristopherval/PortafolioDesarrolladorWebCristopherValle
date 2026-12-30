/** Botón fijo de contacto: abre y cierra las opciones de llamar, WhatsApp y SMS. */
const caja = document.querySelector<HTMLElement>('#llamar')!;
const boton = caja.querySelector('button')!;
const opciones = caja.querySelector('ul')!;

function poner(abierto: boolean) {
  opciones.hidden = !abierto;
  boton.setAttribute('aria-expanded', String(abierto));
}

boton.addEventListener('click', () => poner(opciones.hidden));
opciones.addEventListener('click', (e) => (e.target as Element).closest('a') && poner(false));
document.addEventListener('pointerdown', (e) => !caja.contains(e.target as Node) && poner(false));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || opciones.hidden) return;
  poner(false);
  boton.focus();
});
// Al salir con el tabulador se cierra
caja.addEventListener('focusout', (e) => {
  if (e.relatedTarget && !caja.contains(e.relatedTarget as Node)) poner(false);
});

export {};
