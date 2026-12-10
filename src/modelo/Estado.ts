/** Estado posible de una tarea. */
export interface Estado {
  readonly codigo: 'P' | 'E' | 'T' | 'C';
  readonly etiqueta: string;
}

export const PENDIENTE: Estado = { codigo: 'P', etiqueta: 'Pendiente' };
export const EN_CURSO: Estado = { codigo: 'E', etiqueta: 'En curso' };
export const TERMINADA: Estado = { codigo: 'T', etiqueta: 'Terminada' };
export const CANCELADA: Estado = { codigo: 'C', etiqueta: 'Cancelada' };

/** Todos los estados válidos (única fuente de verdad). */
export const ESTADOS: readonly Estado[] = [PENDIENTE, EN_CURSO, TERMINADA, CANCELADA];

/**
 * Busca un estado por su código (P, E, T, C), sin distinguir mayúsculas.
 * @param codigo Código ingresado.
 * @returns El estado, o undefined si el código no existe.
 */
export const buscarEstado = (codigo: string): Estado | undefined =>
  ESTADOS.find((estado) => estado.codigo === codigo.trim().toUpperCase());
