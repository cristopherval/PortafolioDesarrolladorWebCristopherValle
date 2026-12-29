/** Textos de las dos demos de la portada. Los dos idiomas deben tener las mismas claves. */
import type { Idioma } from '../config';

const en = {
  obra: {
    marca: 'Your company', giro: 'Concrete work', nota: 'Sample data and prices',
    calc: 'Calc', cotizaciones: 'Quotes', finanzas: 'Finance', trafico: 'Traffic',
    concreto: 'Concrete (cubic yards)', footing: 'Footing (cubic yards)', demolicion: 'Concrete demolition (sq.ft.)',
    seccion: 'Section', agregar: '+ Add section', quitar: 'Remove', largo: 'Length (ft)', ancho: 'Width (ft)', anchoIn: 'Width (in)', grosor: 'Depth (in)',
    totalYardas: 'Total cubic yards', totalPies: 'Total sq.ft.', precioPie: 'Price / sq.ft. ($)', precioDemo: 'Demolition price',
    estimados: 'Estimated values', guia: 'Guide to fill in the materials.', espaciado: 'Rebar spacing (divisor)',
    porPie: 'Price per sq.ft.', area: 'Area (sq.ft.)', sumaAreas: 'Adds up all sections', precioArea: 'Sq.ft. price',
    materiales: 'Materials (quote)', ayudaMat: 'Change the quantity. Unit prices can be adjusted.', cant: 'Qty', unidad: 'Unit price', total: 'Total',
    gMateriales: 'Materials', gTrabajo: 'Crew and machinery',
    varilla4: 'Rebar #4', c3000: 'Concrete 3000', excavadora: 'Mini excavator', obrero: 'Labor',
    cliente: 'Customer details', trabajo: 'Job title', trabajoEj: 'Driveway and walkway', nombre: 'Customer', nombreEj: 'Name',
    totales: 'Totals', subtotal: 'Subtotal', costoMat: 'Materials', ganancia: 'Profit', limpiar: 'Clear', guardar: 'Save quote', guardada: 'Quote saved',
    buscar: 'Search by name…', sinResultados: 'No quotes with that name.', pendiente: 'To sign', firmada: 'Signed', nuevoTrabajo: 'New concrete slab', clienteNuevo: 'New customer',
    factura: 'Invoice', para: 'Bill to', descripcion: 'Description', items: ['3000 psi concrete', '1/2 rebar', 'Footing', '4" thick'],
    pagado: 'Amount paid', saldo: 'Balance due', firmaCliente: 'Customer signature', firmaAqui: 'Sign here with your finger', borrar: 'Clear signature', volver: 'Back', confirmar: 'Confirm invoice', faltaFirma: 'Sign the box first', confirmada: 'Invoice signed',
    cobrado: 'Collected', porCobrar: 'To collect', neta: 'Net profit', trabajos: 'Saved jobs', cobrarTodo: 'Mark as paid',
    visitas: 'Website visits', llamadas: 'Calls', solicitudes: 'Quote requests', ultimos: 'Last 28 days', origen: 'Where they come from', google: 'Google search', directo: 'Direct', facebook: 'Facebook',
    ajustes: 'Light or dark theme', app: 'Sample contractor app',
  },
  perros: {
    marca: 'Your grooming shop', registro: 'Register your dog', paso: 'Step {n} of 6', siguiente: 'Next', atras: 'Back', saltar: 'Skip', enviar: 'Send',
    qNombre: 'What’s your dog’s name?', phNombre: 'e.g. Max', eNombre: 'Please type your dog’s name',
    qDueno: 'Owner’s name', nombre: 'First name', apellido: 'Last name', eDueno: 'Please type your first name',
    qTelefono: 'What’s your phone number?', sTelefono: 'We’ll let you know when {perro} is ready.', eTelefono: 'Type all 10 digits, or skip',
    qRaza: 'What breed is {perro}?', sRaza: 'Search for it, or type it if it is not on the list.', phRaza: 'Search breed…', agregar: 'Add “{raza}”',
    qDetalles: 'Tell us about {perro}', color: 'Color', colores: ['White', 'Black', 'Brown', 'Golden'], sexo: 'Sex', macho: 'Male', hembra: 'Female',
    qCorte: 'How would you like {perro}’s cut?', sCorte: 'Optional. In your own words.', phCorte: 'e.g. Short body, round face',
    listo: '{perro} is registered!', listoSub: 'Now see what the shop sees.', ver: 'Open the shop’s view',
    nuevos: 'New dogs', hoy: 'Today', revisar: 'New dog to review', sinDato: 'Not given', dueno: 'Owner', telefono: 'Phone', raza: 'Breed', corte: 'Cut', aprobar: 'Approve and book', rechazar: 'Discard',
    nada: 'No new dogs to review.', citas: 'Today’s appointments', servicio: 'Full service', bano: 'Bath and nails', vacunas: 'Vaccines up to date', vence: 'Rabies due in 5 days', falta: 'Vaccines not on file',
    perrosHoy: 'Dogs', ingresos: 'Income', porVencer: 'Due soon', otra: 'Register another dog', aprobado: '{perro} is on today’s schedule', app: 'Sample grooming app',
  },
};
type Textos = typeof en;

const es: Textos = {
  obra: {
    marca: 'Tu empresa', giro: 'Trabajos de concreto', nota: 'Datos y precios de ejemplo',
    calc: 'Calc', cotizaciones: 'Cotizaciones', finanzas: 'Finanzas', trafico: 'Tráfico',
    concreto: 'Concreto (yardas cúbicas)', footing: 'Footing (yardas cúbicas)', demolicion: 'Demolición de concreto (sq.ft.)',
    seccion: 'Sector', agregar: '+ Agregar sector', quitar: 'Quitar', largo: 'Largo (ft)', ancho: 'Ancho (ft)', anchoIn: 'Ancho (in)', grosor: 'Grosor (in)',
    totalYardas: 'Total yardas cúbicas', totalPies: 'Total sq.ft.', precioPie: 'Precio / sq.ft. ($)', precioDemo: 'Precio demolición',
    estimados: 'Valores estimados', guia: 'Te guían para llenar los materiales.', espaciado: 'Espaciado varilla (divisor)',
    porPie: 'Precio por sq.ft.', area: 'Área (sq.ft.)', sumaAreas: 'Suma todos los sectores', precioArea: 'Precio sq.ft.',
    materiales: 'Materiales (cotización)', ayudaMat: 'Cambia la cantidad. Los precios se pueden ajustar.', cant: 'Cant', unidad: 'Precio', total: 'Total',
    gMateriales: 'Materiales', gTrabajo: 'Personal y maquinaria',
    varilla4: 'Varilla #4', c3000: 'Concreto 3000', excavadora: 'Mini excavadora', obrero: 'Mano de obra',
    cliente: 'Datos del cliente', trabajo: 'Título del trabajo', trabajoEj: 'Entrada y acera', nombre: 'Cliente', nombreEj: 'Nombre',
    totales: 'Totales', subtotal: 'Subtotal', costoMat: 'Materiales', ganancia: 'Ganancia', limpiar: 'Limpiar', guardar: 'Guardar cotización', guardada: 'Cotización guardada',
    buscar: 'Buscar por nombre…', sinResultados: 'No hay cotizaciones con ese nombre.', pendiente: 'Por firmar', firmada: 'Firmada', nuevoTrabajo: 'Losa de concreto nueva', clienteNuevo: 'Cliente nuevo',
    factura: 'Factura', para: 'Cliente', descripcion: 'Descripción', items: ['Concreto 3000 psi', 'Varilla 1/2', 'Footing', '4" de grosor'],
    pagado: 'Pagado', saldo: 'Saldo', firmaCliente: 'Firma del cliente', firmaAqui: 'Firma aquí con el dedo', borrar: 'Borrar firma', volver: 'Volver', confirmar: 'Confirmar factura', faltaFirma: 'Primero firma en el recuadro', confirmada: 'Factura firmada',
    cobrado: 'Cobrado', porCobrar: 'Por cobrar', neta: 'Ganancia limpia', trabajos: 'Trabajos guardados', cobrarTodo: 'Marcar como pagado',
    visitas: 'Visitas al sitio', llamadas: 'Llamadas', solicitudes: 'Solicitudes', ultimos: 'Últimos 28 días', origen: 'De dónde llegan', google: 'Búsqueda de Google', directo: 'Directo', facebook: 'Facebook',
    ajustes: 'Tema claro u oscuro', app: 'App de ejemplo para contratistas',
  },
  perros: {
    marca: 'Tu peluquería canina', registro: 'Registra a tu perro', paso: 'Paso {n} de 6', siguiente: 'Siguiente', atras: 'Atrás', saltar: 'Saltar', enviar: 'Enviar',
    qNombre: '¿Cómo se llama tu perro?', phNombre: 'Ej. Max', eNombre: 'Escribe el nombre de tu perro',
    qDueno: 'Nombre del dueño', nombre: 'Nombre', apellido: 'Apellido', eDueno: 'Escribe tu nombre',
    qTelefono: '¿Cuál es tu teléfono?', sTelefono: 'Te avisamos cuando {perro} esté listo.', eTelefono: 'Escribe los 10 dígitos o salta este paso',
    qRaza: '¿De qué raza es {perro}?', sRaza: 'Búscala, o escríbela si no está en la lista.', phRaza: 'Buscar raza…', agregar: 'Agregar “{raza}”',
    qDetalles: 'Cuéntanos de {perro}', color: 'Color', colores: ['Blanco', 'Negro', 'Café', 'Dorado'], sexo: 'Sexo', macho: 'Macho', hembra: 'Hembra',
    qCorte: '¿Cómo quieres el corte de {perro}?', sCorte: 'Opcional. Con tus palabras.', phCorte: 'Ej. Cuerpo corto, cara redonda',
    listo: '¡{perro} quedó registrado!', listoSub: 'Ahora mira lo que ve el negocio.', ver: 'Abrir la vista del negocio',
    nuevos: 'Perros nuevos', hoy: 'Hoy', revisar: 'Perro nuevo por revisar', sinDato: 'Sin dato', dueno: 'Dueño', telefono: 'Teléfono', raza: 'Raza', corte: 'Corte', aprobar: 'Aprobar y dar cita', rechazar: 'Descartar',
    nada: 'No hay perros nuevos por revisar.', citas: 'Citas de hoy', servicio: 'Servicio completo', bano: 'Baño y uñas', vacunas: 'Vacunas al día', vence: 'Rabia vence en 5 días', falta: 'Faltan sus vacunas',
    perrosHoy: 'Perros', ingresos: 'Ingresos', porVencer: 'Por vencer', otra: 'Registrar otro perro', aprobado: '{perro} ya está en la agenda de hoy', app: 'App de ejemplo para peluquerías caninas',
  },
};

export type TextosObra = Textos['obra'];
export type TextosPerros = Textos['perros'];
export const DEMOS: Record<Idioma, Textos> = { en, es };
