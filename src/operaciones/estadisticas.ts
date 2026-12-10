import { DIFICULTADES, Dificultad } from '../modelo/Dificultad';
import { ESTADOS, Estado } from '../modelo/Estado';
import { Tarea } from '../modelo/Tarea';
import { tieneDificultad, tieneEstado } from './filtros';
import { Predicado } from './tipos';

/** Cantidad y porcentaje de tareas de una categoría (un estado o una dificultad). */
export interface Distribucion<T> {
  readonly categoria: T;
  readonly cantidad: number;
  readonly porcentaje: number;
}

/** Porcentaje con un decimal; si no hay tareas, 0. */
const calcularPorcentaje = (cantidad: number, total: number): number =>
  total === 0 ? 0 : Math.round((cantidad * 1000) / total) / 10;

/**
 * Reparte las tareas entre las categorías dadas.
 * @param categorias Todas las categorías posibles (aunque no tengan tareas).
 * @param perteneceA Crea el predicado que dice si una tarea es de esa categoría.
 */
const distribuir = <T>(
  categorias: readonly T[],
  perteneceA: (categoria: T) => Predicado,
  tareas: readonly Tarea[],
): readonly Distribucion<T>[] =>
  categorias.map((categoria) => {
    const cantidad = tareas.filter(perteneceA(categoria)).length;
    return { categoria, cantidad, porcentaje: calcularPorcentaje(cantidad, tareas.length) };
  });

/** Cantidad total de tareas. */
export const totalTareas = (tareas: readonly Tarea[]): number => tareas.length;

/** Cantidad y porcentaje de tareas en cada estado. */
export const distribucionPorEstado = (tareas: readonly Tarea[]): readonly Distribucion<Estado>[] =>
  distribuir(ESTADOS, tieneEstado, tareas);

/** Cantidad y porcentaje de tareas en cada dificultad. */
export const distribucionPorDificultad = (
  tareas: readonly Tarea[],
): readonly Distribucion<Dificultad>[] => distribuir(DIFICULTADES, tieneDificultad, tareas);
