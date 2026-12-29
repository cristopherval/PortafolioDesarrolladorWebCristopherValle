import { useEffect, useRef, useState, type ReactNode, type SubmitEvent } from 'react';
import { MARCA } from '../config';

type Campo = 'nombre' | 'correo' | 'mensaje';
type Texto =
  | 'nombre' | 'nombreEj' | 'errNombre' | 'correo' | 'correoEj' | 'errCorreo' | 'telefono' | 'telefonoEj'
  | 'mensaje' | 'mensajeEj' | 'errMensaje' | 'enviar' | 'enviando' | 'ok' | 'fallo' | 'whatsapp' | 'saludo' | 'tel';

interface Props {
  textos: Record<Texto, string>;
  /** Primera frase del mensaje según el ?tema= del botón que trajo a la persona. */
  inicios: Record<string, string>;
}

/*
  El sitio es estático: FormSubmit recibe el envío y lo reenvía a MARCA.correo.
  La PRIMERA vez que se envía desde el dominio publicado manda un correo de
  activación; hasta confirmarlo no llega ningún mensaje.
*/
const DESTINO = `https://formsubmit.co/ajax/${MARCA.correo}`;

const CAMPO =
  'block w-full rounded-md border-2 bg-white px-4 py-3.5 text-tinta placeholder:text-[#5d6f92] outline-none focus:border-azul focus:ring-3 focus:ring-azul/25';

export default function FormularioContacto({ textos: x, inicios }: Props) {
  const [error, setError] = useState<Campo | null>(null);
  const [estado, setEstado] = useState<'listo' | 'enviando' | 'ok' | 'fallo'>('listo');
  const mensaje = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const tema = new URLSearchParams(location.search).get('tema') ?? '';
    if (mensaje.current && !mensaje.current.value && Object.hasOwn(inicios, tema)) mensaje.current.value = inicios[tema] ?? '';
  }, [inicios]);
  const mensajes: Record<Campo, string> = { nombre: x.errNombre, correo: x.errCorreo, mensaje: x.errMensaje };

  /** Marca y enfoca el primer campo con problema. WhatsApp no necesita correo. */
  function validar(form: HTMLFormElement, pideCorreo: boolean): FormData | null {
    const datos = new FormData(form);
    const texto = (c: string) => String(datos.get(c) ?? '').trim();
    const correo = form.elements.namedItem('correo') as HTMLInputElement;
    let malo: Campo | null = null;
    if (!texto('nombre')) malo = 'nombre';
    else if (pideCorreo && (!texto('correo') || !correo.checkValidity())) malo = 'correo';
    else if (!texto('mensaje')) malo = 'mensaje';
    setError(malo);
    setEstado('listo');
    if (malo) {
      (form.elements.namedItem(malo) as HTMLElement).focus();
      return null;
    }
    return datos;
  }

  async function enviar(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const datos = validar(form, true);
    if (!datos) return;
    setEstado('enviando');
    datos.set('_subject', `Nuevo contacto desde ${MARCA.nombre}`);
    datos.set('_replyto', String(datos.get('correo')));
    try {
      const r = await fetch(DESTINO, { method: 'POST', headers: { Accept: 'application/json' }, body: datos });
      const j = (await r.json()) as { success?: string | boolean; message?: string };
      // FormSubmit puede contestar 200 con success "false"
      if (String(j.success) !== 'true') throw new Error(j.message);
      form.reset();
      setEstado('ok');
    } catch (err) {
      console.warn('Formulario:', err);
      setEstado('fallo');
    }
  }

  function porWhatsapp(form: HTMLFormElement | null) {
    const datos = form && validar(form, false);
    if (!datos) return;
    const tel = String(datos.get('telefono') ?? '').trim();
    const cuerpo = `${x.saludo} ${String(datos.get('nombre')).trim()}.\n${tel ? `${x.tel} ${tel}\n` : ''}\n${String(datos.get('mensaje')).trim()}`;
    window.open(`https://wa.me/${MARCA.whatsapp}?text=${encodeURIComponent(cuerpo)}`, '_blank', 'noopener');
  }

  const props = (c: Campo) => ({
    id: c,
    name: c,
    'aria-invalid': error === c,
    'aria-describedby': error === c ? `${c}-error` : undefined,
    onChange: () => error === c && setError(null),
    className: `${CAMPO} ${error === c ? 'border-[#c62828]' : 'border-[#a9bddb]'}`,
  });
  const etiqueta = (c: string, texto: string, hijo: ReactNode) => (
    <div>
      <label htmlFor={c} className="mb-2 block font-semibold">{texto}</label>
      {hijo}
      {error === c && <p id={`${c}-error`} role="alert" className="mt-2 font-semibold text-[#b71c1c]">{mensajes[c as Campo]}</p>}
    </div>
  );

  return (
    <form noValidate onSubmit={enviar} className="grid gap-6 rounded-xl bg-white p-6 text-tinta sm:p-10">
      {/* Trampa para bots: una persona nunca la ve */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />
      {etiqueta('nombre', x.nombre, <input {...props('nombre')} type="text" autoComplete="name" placeholder={x.nombreEj} required />)}
      <div className="grid gap-6 sm:grid-cols-2">
        {etiqueta('correo', x.correo, <input {...props('correo')} type="email" autoComplete="email" placeholder={x.correoEj} required />)}
        {etiqueta('telefono', x.telefono, <input id="telefono" name="telefono" type="tel" autoComplete="tel" placeholder={x.telefonoEj} className={`${CAMPO} border-[#a9bddb]`} />)}
      </div>
      {etiqueta('mensaje', x.mensaje, <textarea ref={mensaje} {...props('mensaje')} rows={5} placeholder={x.mensajeEj} required />)}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" disabled={estado === 'enviando'} className="min-h-14 flex-1 cursor-pointer rounded-md bg-azul px-6 font-bold text-white transition-colors hover:bg-tinta disabled:cursor-wait disabled:opacity-60">
          {estado === 'enviando' ? x.enviando : x.enviar}
        </button>
        <button type="button" onClick={(e) => porWhatsapp(e.currentTarget.form)} className="min-h-14 flex-1 cursor-pointer rounded-md border-2 border-tinta px-6 font-bold transition-colors hover:bg-tinta hover:text-white">
          {x.whatsapp}
        </button>
      </div>
      <p role="status" className={estado === 'ok' ? 'font-bold text-azul' : estado === 'fallo' ? 'font-semibold text-[#b71c1c]' : 'empty:-mt-6'}>
        {estado === 'ok' ? x.ok : estado === 'fallo' ? x.fallo : null}
      </p>
    </form>
  );
}
