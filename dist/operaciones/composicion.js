"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pipe = void 0;
/**
 * Compone funciones de izquierda a derecha: pipe(f, g, h)(x) equivale a h(g(f(x))).
 * @param funciones Funciones que reciben y devuelven el mismo tipo.
 * @returns Una función que aplica todas en orden.
 */
const pipe = (...funciones) => (valor) => funciones.reduce((acumulado, funcion) => funcion(acumulado), valor);
exports.pipe = pipe;
