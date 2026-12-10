"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.interpretarNumeros = exports.interpretarNumero = exports.interpretarConfirmacion = exports.interpretarFecha = exports.interpretarDificultad = exports.interpretarEstado = exports.interpretarTextoNoVacio = exports.interpretarDescripcion = exports.interpretarTitulo = exports.interpretarEdicion = exports.conValorPorDefecto = exports.MANTENER = exports.intentar = exports.fallo = exports.exito = void 0;
const Dificultad_1 = require("../modelo/Dificultad");
const Estado_1 = require("../modelo/Estado");
const validaciones_1 = require("../modelo/validaciones");
/** Crea un resultado válido con el valor dado. */
const exito = (valor) => ({ valido: true, valor });
exports.exito = exito;
/** Crea un resultado inválido con un mensaje de error. */
const fallo = (error) => ({ valido: false, error });
exports.fallo = fallo;
/** Ejecuta una validación que puede lanzar un Error y lo convierte en Resultado. */
const intentar = (operacion) => {
    try {
        return (0, exports.exito)(operacion());
    }
    catch (error) {
        return (0, exports.fallo)(error instanceof Error ? error.message : 'Dato inválido.');
    }
};
exports.intentar = intentar;
/** Marca de "no cambiar este dato" en los formularios de edición. */
exports.MANTENER = Symbol('mantener');
/** Si el texto está en blanco, usa el valor por defecto; si no, lo interpreta. */
const conValorPorDefecto = (interpretar, porDefecto) => (texto) => texto.trim() === '' ? (0, exports.exito)(porDefecto) : interpretar(texto);
exports.conValorPorDefecto = conValorPorDefecto;
/**
 * Para formularios de edición: Enter solo mantiene el valor, un espacio lo deja en blanco
 * (`valorVacio`) y cualquier otro texto se interpreta.
 */
const interpretarEdicion = (interpretar, valorVacio) => (texto) => {
    if (texto === '')
        return (0, exports.exito)(exports.MANTENER);
    if (texto.trim() === '')
        return valorVacio;
    return interpretar(texto);
};
exports.interpretarEdicion = interpretarEdicion;
/** Interpreta un título (obligatorio, hasta 100 caracteres). */
const interpretarTitulo = (texto) => (0, exports.intentar)(() => (0, validaciones_1.validarTitulo)(texto));
exports.interpretarTitulo = interpretarTitulo;
/** Interpreta una descripción (hasta 500 caracteres). */
const interpretarDescripcion = (texto) => (0, exports.intentar)(() => (0, validaciones_1.validarDescripcion)(texto.trim()));
exports.interpretarDescripcion = interpretarDescripcion;
/** Interpreta un texto que no puede estar en blanco. */
const interpretarTextoNoVacio = (texto) => texto.trim() === '' ? (0, exports.fallo)('Escribe al menos un carácter.') : (0, exports.exito)(texto.trim());
exports.interpretarTextoNoVacio = interpretarTextoNoVacio;
/** Interpreta la letra de un estado (P, E, T o C). */
const interpretarEstado = (texto) => {
    const estado = (0, Estado_1.buscarEstado)(texto);
    return estado ? (0, exports.exito)(estado) : (0, exports.fallo)('Elige una opción: P, E, T o C.');
};
exports.interpretarEstado = interpretarEstado;
/** Interpreta un nivel de dificultad (1, 2 o 3). */
const interpretarDificultad = (texto) => {
    const limpio = texto.trim();
    const dificultad = /^[1-3]$/.test(limpio) ? (0, Dificultad_1.buscarDificultad)(Number(limpio)) : undefined;
    return dificultad ? (0, exports.exito)(dificultad) : (0, exports.fallo)('Elige una opción: 1, 2 o 3.');
};
exports.interpretarDificultad = interpretarDificultad;
const MENSAJE_FECHA = 'Usa el formato dd/mm/aaaa con una fecha real.';
const PATRON_FECHA = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;
/** Interpreta dd/mm/aaaa. La fecha queda al final de ese día, para que venza al terminar el día. */
const interpretarFecha = (texto) => {
    const partes = PATRON_FECHA.exec(texto.trim());
    if (partes === null)
        return (0, exports.fallo)(MENSAJE_FECHA);
    const [dia, mes, anio] = partes.slice(1).map(Number);
    const fecha = new Date(anio, mes - 1, dia, 23, 59, 59, 999);
    const existe = fecha.getFullYear() === anio && fecha.getMonth() === mes - 1 && fecha.getDate() === dia;
    return existe ? (0, exports.exito)(fecha) : (0, exports.fallo)(MENSAJE_FECHA);
};
exports.interpretarFecha = interpretarFecha;
/** Interpreta una confirmación: S (sí) o N (no). */
const interpretarConfirmacion = (texto) => {
    const respuesta = texto.trim().toUpperCase();
    if (respuesta === 'S')
        return (0, exports.exito)(true);
    if (respuesta === 'N')
        return (0, exports.exito)(false);
    return (0, exports.fallo)('Responde S o N.');
};
exports.interpretarConfirmacion = interpretarConfirmacion;
/** Interpreta un número entero entre `minimo` y `maximo`. */
const interpretarNumero = (texto, maximo, minimo = 1) => {
    const limpio = texto.trim();
    const numero = /^\d+$/.test(limpio) ? Number(limpio) : Number.NaN;
    return numero >= minimo && numero <= maximo
        ? (0, exports.exito)(numero)
        : (0, exports.fallo)(`Introduce un número entre ${minimo} y ${maximo}.`);
};
exports.interpretarNumero = interpretarNumero;
/** Interpreta números entre 1 y `maximo` separados por comas. */
const interpretarNumeros = (texto, maximo) => {
    const resultados = texto.split(',').map((parte) => (0, exports.interpretarNumero)(parte, maximo));
    const numeros = resultados.flatMap((resultado) => (resultado.valido ? [resultado.valor] : []));
    return numeros.length === resultados.length
        ? (0, exports.exito)(numeros)
        : (0, exports.fallo)(`Introduce números entre 1 y ${maximo} separados por comas.`);
};
exports.interpretarNumeros = interpretarNumeros;
