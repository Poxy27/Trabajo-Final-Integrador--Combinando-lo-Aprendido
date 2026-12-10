import { DIFICIL } from '../modelo/Dificultad';
import { EN_CURSO, PENDIENTE } from '../modelo/Estado';
import { Tarea } from '../modelo/Tarea';
import { filtrarPor, tieneEstado } from './filtros';
import { Predicado, Transformacion } from './tipos';

/** Predicado: la tarea sigue activa (pendiente o en curso). */
export const estaActiva: Predicado = (tarea) =>
  tieneEstado(PENDIENTE)(tarea) || tieneEstado(EN_CURSO)(tarea);

/** Predicado: la tarea es difícil. */
export const esDificil: Predicado = (tarea) => tarea.dificultad.nivel === DIFICIL.nivel;

/**
 * Predicado: la tarea es de prioridad alta (difícil y todavía activa).
 * Se evalúa primero la condición más restrictiva.
 */
export const esPrioridadAlta: Predicado = (tarea) => esDificil(tarea) && estaActiva(tarea);

/**
 * Crea el predicado: la tarea está vencida (tiene vencimiento anterior a `ahora` y sigue activa).
 * @param ahora Fecha de referencia.
 */
export const estaVencida =
  (ahora: Date): Predicado =>
  (tarea) =>
    tarea.vencimiento !== undefined && tarea.vencimiento < ahora && estaActiva(tarea);

/**
 * Crea el predicado: la tarea figura entre las relacionadas de `tarea`.
 * @param tarea Tarea de referencia.
 */
export const estaRelacionadaCon =
  (tarea: Tarea): Predicado =>
  (otra) =>
    tarea.relacionadas.includes(otra.id);

/** Todas las tareas de prioridad alta. */
export const tareasPrioridadAlta: Transformacion = filtrarPor(esPrioridadAlta);

/** Todas las tareas vencidas a la fecha `ahora`. */
export const tareasVencidas = (ahora: Date): Transformacion => filtrarPor(estaVencida(ahora));

/** Todas las tareas relacionadas con `tarea`. */
export const tareasRelacionadas = (tarea: Tarea): Transformacion =>
  filtrarPor(estaRelacionadaCon(tarea));
