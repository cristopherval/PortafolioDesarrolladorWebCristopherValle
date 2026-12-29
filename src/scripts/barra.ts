/** Panel de servicios de la barra: lo abren "Servicios" y el botón de menú del teléfono. */
const barra = document.querySelector<HTMLElement>('.bar')!;
const menu = document.querySelector<HTMLElement>('#menu')!;
const botones = [...barra.querySelectorAll<HTMLButtonElement>('[data-menu]')];

function poner(abierto: boolean) {
  menu.hidden = !abierto;
  barra.classList.toggle('is-open', abierto);
  botones.forEach((b) => b.setAttribute('aria-expanded', String(abierto)));
}

botones.forEach((b) => b.addEventListener('click', () => poner(menu.hidden)));
menu.addEventListener('click', (e) => (e.target as Element).closest('a') && poner(false));
document.addEventListener('pointerdown', (e) => !menu.hidden && !barra.contains(e.target as Node) && poner(false));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || menu.hidden) return;
  poner(false);
  botones.find((b) => b.offsetParent)?.focus();
});
// Al salir con el tabulador se cierra. Sin relatedTarget fue un clic, y ya se atendió arriba
barra.addEventListener('focusout', (e) => {
  if (e.relatedTarget && !barra.contains(e.relatedTarget as Node)) poner(false);
});

export {};
