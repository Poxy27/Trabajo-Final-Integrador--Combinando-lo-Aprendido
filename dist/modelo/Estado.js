"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buscarEstado = exports.ESTADOS = exports.CANCELADA = exports.TERMINADA = exports.EN_CURSO = exports.PENDIENTE = void 0;
exports.PENDIENTE = { codigo: 'P', etiqueta: 'Pendiente' };
exports.EN_CURSO = { codigo: 'E', etiqueta: 'En curso' };
exports.TERMINADA = { codigo: 'T', etiqueta: 'Terminada' };
exports.CANCELADA = { codigo: 'C', etiqueta: 'Cancelada' };
/** Todos los estados válidos (única fuente de verdad). */
exports.ESTADOS = [exports.PENDIENTE, exports.EN_CURSO, exports.TERMINADA, exports.CANCELADA];
/**
 * Busca un estado por su código (P, E, T, C), sin distinguir mayúsculas.
 * @param codigo Código ingresado.
 * @returns El estado, o undefined si el código no existe.
 */
const buscarEstado = (codigo) => exports.ESTADOS.find((estado) => estado.codigo === codigo.trim().toUpperCase());
exports.buscarEstado = buscarEstado;
