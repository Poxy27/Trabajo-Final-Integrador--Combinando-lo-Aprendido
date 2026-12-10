"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.distribucionPorDificultad = exports.distribucionPorEstado = exports.totalTareas = void 0;
const Dificultad_1 = require("../modelo/Dificultad");
const Estado_1 = require("../modelo/Estado");
const filtros_1 = require("./filtros");
/** Porcentaje con un decimal; si no hay tareas, 0. */
const calcularPorcentaje = (cantidad, total) => total === 0 ? 0 : Math.round((cantidad * 1000) / total) / 10;
/**
 * Reparte las tareas entre las categorías dadas.
 * @param categorias Todas las categorías posibles (aunque no tengan tareas).
 * @param perteneceA Crea el predicado que dice si una tarea es de esa categoría.
 */
const distribuir = (categorias, perteneceA, tareas) => categorias.map((categoria) => {
    const cantidad = tareas.filter(perteneceA(categoria)).length;
    return { categoria, cantidad, porcentaje: calcularPorcentaje(cantidad, tareas.length) };
});
/** Cantidad total de tareas. */
const totalTareas = (tareas) => tareas.length;
exports.totalTareas = totalTareas;
/** Cantidad y porcentaje de tareas en cada estado. */
const distribucionPorEstado = (tareas) => distribuir(Estado_1.ESTADOS, filtros_1.tieneEstado, tareas);
exports.distribucionPorEstado = distribucionPorEstado;
/** Cantidad y porcentaje de tareas en cada dificultad. */
const distribucionPorDificultad = (tareas) => distribuir(Dificultad_1.DIFICULTADES, filtros_1.tieneDificultad, tareas);
exports.distribucionPorDificultad = distribucionPorDificultad;
