"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buscarDificultad = exports.DIFICULTADES = exports.DIFICIL = exports.MEDIA = exports.FACIL = void 0;
const MAXIMO_NIVEL = 3;
/**
 * Construye una dificultad con su representación en estrellas.
 * @param nivel Nivel numérico (1 a 3).
 * @param etiqueta Nombre legible.
 */
const crearDificultad = (nivel, etiqueta) => ({
    nivel,
    etiqueta,
    estrellas: '★'.repeat(nivel) + '☆'.repeat(MAXIMO_NIVEL - nivel),
});
exports.FACIL = crearDificultad(1, 'Fácil');
exports.MEDIA = crearDificultad(2, 'Medio');
exports.DIFICIL = crearDificultad(3, 'Difícil');
/** Todas las dificultades válidas (única fuente de verdad). */
exports.DIFICULTADES = [exports.FACIL, exports.MEDIA, exports.DIFICIL];
/**
 * Busca una dificultad por su nivel numérico.
 * @param nivel Número ingresado o leído de un archivo.
 * @returns La dificultad, o undefined si no existe.
 */
const buscarDificultad = (nivel) => exports.DIFICULTADES.find((dificultad) => dificultad.nivel === nivel);
exports.buscarDificultad = buscarDificultad;
