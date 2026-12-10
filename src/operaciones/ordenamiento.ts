import { Comparador, Transformacion } from './tipos';

/** Alfabético ascendente (ignora mayúsculas y tildes). */
export const porTitulo: Comparador = (a, b) =>
  a.titulo.localeCompare(b.titulo, 'es', { sensitivity: 'base' });

/** Vencimiento ascendente; las tareas sin vencimiento van al final. */
export const porVencimiento: Comparador = (a, b) => {
  if (a.vencimiento === undefined && b.vencimiento === undefined) return 0;
  if (a.vencimiento === undefined) return 1;
  if (b.vencimiento === undefined) return -1;
  return a.vencimiento.getTime() - b.vencimiento.getTime();
};

/** Creación ascendente (la más antigua primero). */
export const porCreacion: Comparador = (a, b) => a.creacion.getTime() - b.creacion.getTime();

/** Dificultad ascendente (de fácil a difícil). */
export const porDificultad: Comparador = (a, b) => a.dificultad.nivel - b.dificultad.nivel;

/** Criterio de orden que se ofrece en el menú. */
export interface CriterioOrden {
  readonly etiqueta: string;
  readonly comparador: Comparador;
}

const ordenPorTitulo: CriterioOrden = { etiqueta: 'Título', comparador: porTitulo };
const ordenPorVencimiento: CriterioOrden = {
  etiqueta: 'Fecha de vencimiento',
  comparador: porVencimiento,
};
const ordenPorCreacion: CriterioOrden = { etiqueta: 'Fecha de creación', comparador: porCreacion };
const ordenPorDificultad: CriterioOrden = { etiqueta: 'Dificultad', comparador: porDificultad };

/** Criterios disponibles (única fuente de verdad para el menú). */
export const CRITERIOS_ORDEN: readonly CriterioOrden[] = [
  ordenPorTitulo,
  ordenPorVencimiento,
  ordenPorCreacion,
  ordenPorDificultad,
];

/** Orden con el que se muestran las tareas hasta que la persona elige otro. */
export const ORDEN_INICIAL: CriterioOrden = ordenPorCreacion;

/**
 * Crea una transformación que ordena una copia de las tareas con el comparador dado.
 * @param comparador Regla de orden.
 */
export const ordenarPor =
  (comparador: Comparador): Transformacion =>
  (tareas) =>
    [...tareas].sort(comparador);
