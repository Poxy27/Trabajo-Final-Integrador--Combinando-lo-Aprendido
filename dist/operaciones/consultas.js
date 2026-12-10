"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tareasRelacionadas = exports.tareasVencidas = exports.tareasPrioridadAlta = exports.estaRelacionadaCon = exports.estaVencida = exports.esPrioridadAlta = exports.esDificil = exports.estaActiva = void 0;
const Dificultad_1 = require("../modelo/Dificultad");
const Estado_1 = require("../modelo/Estado");
const filtros_1 = require("./filtros");
/** Predicado: la tarea sigue activa (pendiente o en curso). */
const estaActiva = (tarea) => (0, filtros_1.tieneEstado)(Estado_1.PENDIENTE)(tarea) || (0, filtros_1.tieneEstado)(Estado_1.EN_CURSO)(tarea);
exports.estaActiva = estaActiva;
/** Predicado: la tarea es difícil. */
const esDificil = (tarea) => tarea.dificultad.nivel === Dificultad_1.DIFICIL.nivel;
exports.esDificil = esDificil;
/**
 * Predicado: la tarea es de prioridad alta (difícil y todavía activa).
 * Se evalúa primero la condición más restrictiva.
 */
const esPrioridadAlta = (tarea) => (0, exports.esDificil)(tarea) && (0, exports.estaActiva)(tarea);
exports.esPrioridadAlta = esPrioridadAlta;
/**
 * Crea el predicado: la tarea está vencida (tiene vencimiento anterior a `ahora` y sigue activa).
 * @param ahora Fecha de referencia.
 */
const estaVencida = (ahora) => (tarea) => tarea.vencimiento !== undefined && tarea.vencimiento < ahora && (0, exports.estaActiva)(tarea);
exports.estaVencida = estaVencida;
/**
 * Crea el predicado: la tarea figura entre las relacionadas de `tarea`.
 * @param tarea Tarea de referencia.
 */
const estaRelacionadaCon = (tarea) => (otra) => tarea.relacionadas.includes(otra.id);
exports.estaRelacionadaCon = estaRelacionadaCon;
/** Todas las tareas de prioridad alta. */
exports.tareasPrioridadAlta = (0, filtros_1.filtrarPor)(exports.esPrioridadAlta);
/** Todas las tareas vencidas a la fecha `ahora`. */
const tareasVencidas = (ahora) => (0, filtros_1.filtrarPor)((0, exports.estaVencida)(ahora));
exports.tareasVencidas = tareasVencidas;
/** Todas las tareas relacionadas con `tarea`. */
const tareasRelacionadas = (tarea) => (0, filtros_1.filtrarPor)((0, exports.estaRelacionadaCon)(tarea));
exports.tareasRelacionadas = tareasRelacionadas;
