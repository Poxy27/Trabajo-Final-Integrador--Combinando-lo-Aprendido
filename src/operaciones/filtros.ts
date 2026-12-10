import { Dificultad } from '../modelo/Dificultad';
import { Estado } from '../modelo/Estado';
import { Predicado, Transformacion } from './tipos';

/** Quita tildes y mayúsculas para comparar textos de forma flexible. */
export const normalizarTexto = (texto: string): string =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Predicado: la tarea tiene el estado indicado. */
export const tieneEstado =
  (estado: Estado): Predicado =>
  (tarea) =>
    tarea.estado.codigo === estado.codigo;

/** Predicado: la tarea tiene la dificultad indicada. */
export const tieneDificultad =
  (dificultad: Dificultad): Predicado =>
  (tarea) =>
    tarea.dificultad.nivel === dificultad.nivel;

/** Predicado: el título de la tarea contiene el texto buscado (sin importar mayúsculas ni tildes). */
export const tituloContiene =
  (texto: string): Predicado =>
  (tarea) =>
    normalizarTexto(tarea.titulo).includes(normalizarTexto(texto));

/** Transformación que no descarta ninguna tarea. */
export const sinFiltro: Transformacion = (tareas) => tareas;

/**
 * Crea una transformación que conserva solo las tareas que cumplen el predicado.
 * @param predicado Condición a cumplir.
 */
export const filtrarPor =
  (predicado: Predicado): Transformacion =>
  (tareas) =>
    tareas.filter(predicado);
