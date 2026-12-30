/**
 * Recibe el formulario de contacto: guarda el mensaje en D1 y lo manda por
 * correo. Si el correo falla, el mensaje queda guardado y se reintenta cada hora.
 * El resto del sitio son archivos estáticos (dist/).
 */
interface Sentencia {
  bind(...v: unknown[]): Sentencia;
  run(): Promise<{ meta: { last_row_id: number } }>;
  all<T>(): Promise<{ results: T[] }>;
}
interface Env {
  ASSETS: { fetch(r: Request): Promise<Response> };
  DB: { prepare(sql: string): Sentencia };
  CORREO: { send(m: { to: string; from: { email: string; name: string }; replyTo: { email: string; name: string }; subject: string; text: string }): Promise<unknown> };
  LIMITE: { limit(o: { key: string }): Promise<{ success: boolean }> };
  DESTINO: string;
  REMITENTE: string;
}
interface Contexto { waitUntil(p: Promise<unknown>): void }
interface Mensaje { nombre: string; correo: string; telefono: string; mensaje: string; idioma: string }

/** La copia de GitHub Pages también usa este formulario. */
const ORIGENES = ['https://valleylabs.fitcore-hn.com', 'https://cristopherval.github.io'];

const linea = (v: unknown, max: number) => String(v ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max);

function enviar(env: Env, m: Mensaje) {
  return env.CORREO.send({
    to: env.DESTINO,
    from: { email: env.REMITENTE, name: 'Valley Labs' },
    replyTo: { email: m.correo, name: m.nombre },
    subject: `Nuevo contacto: ${m.nombre}`,
    text: `Nombre: ${m.nombre}\nCorreo: ${m.correo}\nTeléfono: ${m.telefono || 'no lo dejó'}\nIdioma del sitio: ${m.idioma || '-'}\n\n${m.mensaje}\n\n---\nAl responder este correo le contestas directamente a esta persona.`,
  });
}

async function recibir(request: Request, env: Env, ctx: Contexto): Promise<Response> {
  const origen = request.headers.get('Origin') ?? '';
  const propio = origen === new URL(request.url).origin;
  if (!propio && !ORIGENES.includes(origen)) return new Response(null, { status: 403 });
  const cabeceras = { 'Access-Control-Allow-Origin': origen, Vary: 'Origin', 'Cache-Control': 'no-store' };
  const responder = (status: number) => Response.json({ ok: status === 200 }, { status, headers: cabeceras });

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { ...cabeceras, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
  }
  if (request.method !== 'POST') return responder(405);
  const { success } = await env.LIMITE.limit({ key: request.headers.get('CF-Connecting-IP') ?? 'local' });
  if (!success) return responder(429);

  const cuerpo = await request.text();
  if (cuerpo.length > 20_000) return responder(413);
  let d: Record<string, unknown>;
  try {
    d = Object(JSON.parse(cuerpo));
  } catch {
    return responder(400);
  }
  if (d._honey) return responder(200); // trampa para bots: se ignora sin avisar

  const m: Mensaje = {
    nombre: linea(d.nombre, 120),
    correo: linea(d.correo, 200),
    telefono: linea(d.telefono, 40),
    mensaje: String(d.mensaje ?? '').trim().slice(0, 5000),
    idioma: linea(d.idioma, 5),
  };
  if (!m.nombre || !m.mensaje || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(m.correo)) return responder(400);

  let id = 0;
  try {
    id = (await env.DB.prepare('INSERT INTO mensajes (nombre, correo, telefono, mensaje, idioma) VALUES (?, ?, ?, ?, ?)').bind(m.nombre, m.correo, m.telefono, m.mensaje, m.idioma).run()).meta.last_row_id;
  } catch (e) {
    console.error('No se pudo guardar', e);
  }
  if (id) {
    // Ya está guardado: se contesta de una vez y el correo sale aunque cierren la página
    ctx.waitUntil(enviar(env, m).then(() => marcar(env, id)).catch((e) => console.error('No se pudo enviar', e)));
    return responder(200);
  }
  try {
    await enviar(env, m);
    return responder(200);
  } catch (e) {
    console.error('No se pudo enviar', e);
    return responder(502); // ni guardado ni enviado: que la persona lo sepa
  }
}

const marcar = (env: Env, id: number) => env.DB.prepare('UPDATE mensajes SET enviado = 1 WHERE id = ?').bind(id).run();

export default {
  fetch(request: Request, env: Env, ctx: Contexto) {
    const url = new URL(request.url);
    // Quien llega por http pasa a https: sin esto el navegador marca el sitio como no seguro
    if (url.protocol === 'http:' && url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') {
      url.protocol = 'https:';
      return Response.redirect(url.href, 301);
    }
    return url.pathname === '/api/contacto' ? recibir(request, env, ctx) : env.ASSETS.fetch(request);
  },
  async scheduled(_: unknown, env: Env) {
    const { results } = await env.DB.prepare("SELECT * FROM mensajes WHERE enviado = 0 AND creado < datetime('now', '-5 minutes') ORDER BY id LIMIT 20").all<Mensaje & { id: number }>();
    for (const m of results) {
      try {
        await enviar(env, m);
        await marcar(env, m.id);
      } catch (e) {
        console.error('Reintento fallido', m.id, e);
      }
    }
  },
};
