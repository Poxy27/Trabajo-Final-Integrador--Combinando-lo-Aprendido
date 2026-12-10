"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatearEstadisticas = exports.formatearDetalle = exports.formatearListado = exports.formatearOpciones = exports.formatearFecha = exports.SIN_DATOS = void 0;
const estadisticas_1 = require("../operaciones/estadisticas");
/** Texto que se muestra cuando un dato está en blanco. */
exports.SIN_DATOS = 'Sin Datos';
const conDosDigitos = (numero) => String(numero).padStart(2, '0');
/** Formatea una fecha como dd/mm/aaaa, o "Sin Datos" si no hay fecha. */
const formatearFecha = (fecha) => fecha === undefined
    ? exports.SIN_DATOS
    : `${conDosDigitos(fecha.getDate())}/${conDosDigitos(fecha.getMonth() + 1)}/${fecha.getFullYear()}`;
exports.formatearFecha = formatearFecha;
/** Lista de opciones de menú: "  [tecla] etiqueta". */
const formatearOpciones = (opciones) => opciones.map((opcion) => `  [${opcion.tecla}] ${opcion.etiqueta}`).join('\n');
exports.formatearOpciones = formatearOpciones;
/** Lista numerada de tareas (desde 1), usando el título. */
const formatearListado = (tareas) => tareas.map((tarea, indice) => `  [${indice + 1}] ${tarea.titulo}`).join('\n');
exports.formatearListado = formatearListado;
/** Todos los datos de una tarea, con "Sin Datos" donde falten. */
const formatearDetalle = (tarea, relacionadas) => {
    const descripcion = tarea.descripcion?.trim() ? tarea.descripcion : exports.SIN_DATOS;
    const titulosRelacionadas = relacionadas.map((relacionada) => relacionada.titulo).join(', ');
    return [
        `  ${tarea.titulo}`,
        '',
        `  ${descripcion}`,
        '',
        `  Estado:         ${tarea.estado.etiqueta}`,
        `  Dificultad:     ${tarea.dificultad.estrellas} ${tarea.dificultad.etiqueta}`,
        `  Vencimiento:    ${(0, exports.formatearFecha)(tarea.vencimiento)}`,
        `  Creación:       ${(0, exports.formatearFecha)(tarea.creacion)}`,
        `  Última edición: ${(0, exports.formatearFecha)(tarea.ultimaEdicion)}`,
        `  Relacionadas:   ${titulosRelacionadas || exports.SIN_DATOS}`,
    ].join('\n');
};
exports.formatearDetalle = formatearDetalle;
const formatearDistribucion = (distribucion, nombrar) => `  ${nombrar(distribucion.categoria).padEnd(16)} ${String(distribucion.cantidad).padStart(3)}  (${distribucion.porcentaje}%)`;
/** Estadísticas de las tareas: total, y cantidad y porcentaje por estado y por dificultad. */
const formatearEstadisticas = (tareas) => [
    'Estadísticas de tus tareas.',
    '',
    `Total de tareas: ${(0, estadisticas_1.totalTareas)(tareas)}`,
    '',
    'Por estado:',
    ...(0, estadisticas_1.distribucionPorEstado)(tareas).map((d) => formatearDistribucion(d, (e) => e.etiqueta)),
    '',
    'Por dificultad:',
    ...(0, estadisticas_1.distribucionPorDificultad)(tareas).map((d) => formatearDistribucion(d, (x) => `${x.estrellas} ${x.etiqueta}`)),
].join('\n');
exports.formatearEstadisticas = formatearEstadisticas;
