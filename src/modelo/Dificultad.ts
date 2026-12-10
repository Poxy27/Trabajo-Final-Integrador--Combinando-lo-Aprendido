/** Nivel de dificultad de una tarea. */
export interface Dificultad {
  readonly nivel: 1 | 2 | 3;
  readonly etiqueta: string;
  /** Representación visual, por ejemplo ★★☆. */
  readonly estrellas: string;
}

const MAXIMO_NIVEL = 3;

/**
 * Construye una dificultad con su representación en estrellas.
 * @param nivel Nivel numérico (1 a 3).
 * @param etiqueta Nombre legible.
 */
const crearDificultad = (nivel: Dificultad['nivel'], etiqueta: string): Dificultad => ({
  nivel,
  etiqueta,
  estrellas: '★'.repeat(nivel) + '☆'.repeat(MAXIMO_NIVEL - nivel),
});

export const FACIL = crearDificultad(1, 'Fácil');
export const MEDIA = crearDificultad(2, 'Medio');
export const DIFICIL = crearDificultad(3, 'Difícil');

/** Todas las dificultades válidas (única fuente de verdad). */
export const DIFICULTADES: readonly Dificultad[] = [FACIL, MEDIA, DIFICIL];

/**
 * Busca una dificultad por su nivel numérico.
 * @param nivel Número ingresado o leído de un archivo.
 * @returns La dificultad, o undefined si no existe.
 */
export const buscarDificultad = (nivel: number): Dificultad | undefined =>
  DIFICULTADES.find((dificultad) => dificultad.nivel === nivel);
