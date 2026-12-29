/** Portafolio: círculo que sigue al cursor y aparición al hacer scroll. */
const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll<HTMLElement>('.project-media').forEach((media) => {
    const circulo = media.querySelector<HTMLElement>('.mouse-link');
    if (!circulo) return;
    const seguir = (e: MouseEvent) => {
      const r = media.getBoundingClientRect();
      circulo.style.setProperty('--mx', `${e.clientX - r.left}px`);
      circulo.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    media.addEventListener('mousemove', seguir);
    media.addEventListener('mouseenter', seguir);
  });
}

const piezas = document.querySelectorAll<HTMLElement>('.reveal');
if (reducir) {
  piezas.forEach((el) => el.classList.add('is-visible'));
} else {
  document.querySelectorAll<HTMLElement>('.project-grid .reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 2) * 90}ms`;
  });
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-visible');
        observador.unobserve(e.target);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  piezas.forEach((el) => observador.observe(el));
}

export {};
