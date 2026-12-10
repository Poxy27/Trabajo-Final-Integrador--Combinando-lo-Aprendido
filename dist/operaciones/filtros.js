"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filtrarPor = exports.sinFiltro = exports.tituloContiene = exports.tieneDificultad = exports.tieneEstado = exports.normalizarTexto = void 0;
/** Quita tildes y mayúsculas para comparar textos de forma flexible. */
const normalizarTexto = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
exports.normalizarTexto = normalizarTexto;
/** Predicado: la tarea tiene el estado indicado. */
const tieneEstado = (estado) => (tarea) => tarea.estado.codigo === estado.codigo;
exports.tieneEstado = tieneEstado;
/** Predicado: la tarea tiene la dificultad indicada. */
const tieneDificultad = (dificultad) => (tarea) => tarea.dificultad.nivel === dificultad.nivel;
exports.tieneDificultad = tieneDificultad;
/** Predicado: el título de la tarea contiene el texto buscado (sin importar mayúsculas ni tildes). */
const tituloContiene = (texto) => (tarea) => (0, exports.normalizarTexto)(tarea.titulo).includes((0, exports.normalizarTexto)(texto));
exports.tituloContiene = tituloContiene;
/** Transformación que no descarta ninguna tarea. */
const sinFiltro = (tareas) => tareas;
exports.sinFiltro = sinFiltro;
/**
 * Crea una transformación que conserva solo las tareas que cumplen el predicado.
 * @param predicado Condición a cumplir.
 */
const filtrarPor = (predicado) => (tareas) => tareas.filter(predicado);
exports.filtrarPor = filtrarPor;
