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
  billete: {
    marca: 'Billete HN', hola: 'Hi, Daniela', ingreso: 'Income', gasto: 'Expense', balance: 'Balance this month', ingresos: 'Income', gastos: 'Expenses',
    presupuesto: 'Monthly budget', totalMes: 'Month total', de: '{a} of {b}', porDia: 'You can spend {x} a day', pasado: 'You are {x} over budget',
    inicio: 'Home', movs: 'Activity', nuevoGasto: 'New expense', nuevoIngreso: 'New income', monto: 'Amount', categoria: 'Category', nota: 'Note (optional)', notaEj: 'e.g. Groceries',
    guardar: 'Save', cancelar: 'Cancel', eMonto: 'Type an amount greater than zero', guardadoGasto: 'Expense saved', guardadoIngreso: 'Income saved', borrar: 'Delete', borrado: 'Deleted',
    vacio: 'No activity yet. Add an income or an expense.',
    cats: { comida: 'Food', transporte: 'Transport', casa: 'Home', ocio: 'Fun', salario: 'Salary', extra: 'Extra income' },
    notas: ['Paycheck', 'Weekend job', 'Rent', 'Groceries', 'Gas', 'Lunch out', 'Movies'],
    moneda: '$', factor: 1, app: 'Billete HN, a personal finance app',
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
  billete: {
    marca: 'Billete HN', hola: 'Hola, Daniela', ingreso: 'Ingreso', gasto: 'Gasto', balance: 'Balance del mes', ingresos: 'Ingresos', gastos: 'Gastos',
    presupuesto: 'Presupuesto del mes', totalMes: 'Total del mes', de: '{a} de {b}', porDia: 'Podés gastar {x} por día', pasado: 'Te pasaste {x} del presupuesto',
    inicio: 'Inicio', movs: 'Movimientos', nuevoGasto: 'Nuevo gasto', nuevoIngreso: 'Nuevo ingreso', monto: 'Monto', categoria: 'Categoría', nota: 'Nota (opcional)', notaEj: 'Ej. Supermercado',
    guardar: 'Guardar', cancelar: 'Cancelar', eMonto: 'Escribí un monto mayor que cero', guardadoGasto: 'Gasto guardado', guardadoIngreso: 'Ingreso guardado', borrar: 'Borrar', borrado: 'Movimiento borrado',
    vacio: 'Todavía no hay movimientos. Agregá un ingreso o un gasto.',
    cats: { comida: 'Comida', transporte: 'Transporte', casa: 'Casa', ocio: 'Diversión', salario: 'Salario', extra: 'Ingreso extra' },
    notas: ['Sueldo del mes', 'Trabajo de fin de semana', 'Alquiler', 'Supermercado', 'Gasolina', 'Almuerzo', 'Cine'],
    moneda: 'L\u00a0', factor: 10, app: 'Billete HN, una app de finanzas personales',
  },
};

export type TextosObra = Textos['obra'];
export type TextosBillete = Textos['billete'];
export const DEMOS: Record<Idioma, Textos> = { en, es };
