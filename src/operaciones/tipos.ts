import { Tarea } from '../modelo/Tarea';

/** Condición que una tarea cumple o no. */
export type Predicado = (tarea: Tarea) => boolean;

/** Regla de orden entre dos tareas (negativo: a va antes; positivo: b va antes). */
export type Comparador = (a: Tarea, b: Tarea) => number;

/** Operación que recibe una lista de tareas y devuelve otra, sin modificar la original. */
export type Transformacion = (tareas: readonly Tarea[]) => readonly Tarea[];
