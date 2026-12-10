"use strict";
/** Reglas de validación del modelo. Cada función valida una sola cosa y devuelve el valor válido. */
Object.defineProperty(exports, "__esModule", { value: true });
exports.validarFechaOpcional = exports.validarRelacionadas = exports.validarFecha = exports.validarId = exports.validarDescripcion = exports.validarTitulo = exports.LIMITE_DESCRIPCION = exports.LIMITE_TITULO = void 0;
exports.LIMITE_TITULO = 100;
exports.LIMITE_DESCRIPCION = 500;
const esTexto = (valor) => typeof valor === 'string';
const esFechaValida = (valor) => valor instanceof Date && !Number.isNaN(valor.getTime());
/** @throws Error si el título no es texto, está vacío o supera 100 caracteres. */
const validarTitulo = (titulo) => {
    if (!esTexto(titulo) || titulo.trim().length === 0) {
        throw new Error('El título es obligatorio.');
    }
    if (titulo.trim().length > exports.LIMITE_TITULO) {
        throw new Error(`El título no puede superar ${exports.LIMITE_TITULO} caracteres.`);
    }
    return titulo.trim();
};
exports.validarTitulo = validarTitulo;
/** @throws Error si la descripción no es texto o supera 500 caracteres. Puede ser vacía. */
const validarDescripcion = (descripcion) => {
    if (descripcion === undefined)
        return undefined;
    if (!esTexto(descripcion))
        throw new Error('La descripción debe ser texto.');
    if (descripcion.length > exports.LIMITE_DESCRIPCION) {
        throw new Error(`La descripción no puede superar ${exports.LIMITE_DESCRIPCION} caracteres.`);
    }
    return descripcion;
};
exports.validarDescripcion = validarDescripcion;
/** @throws Error si el identificador no es un texto no vacío. */
const validarId = (id) => {
    if (!esTexto(id) || id.trim().length === 0)
        throw new Error('El ID es obligatorio.');
    return id;
};
exports.validarId = validarId;
/** @throws Error si el valor no es una fecha válida. */
const validarFecha = (fecha, nombre) => {
    if (!esFechaValida(fecha))
        throw new Error(`La fecha de ${nombre} no es válida.`);
    return fecha;
};
exports.validarFecha = validarFecha;
/**
 * Valida la lista de IDs de tareas relacionadas. Sin valor equivale a lista vacía; se quitan repetidos.
 * @throws Error si no es una lista de textos o incluye el ID de la propia tarea.
 */
const validarRelacionadas = (valor, idPropio) => {
    if (valor === undefined)
        return [];
    if (!Array.isArray(valor) || !valor.every(esTexto)) {
        throw new Error('Las tareas relacionadas deben ser una lista de IDs.');
    }
    if (valor.includes(idPropio))
        throw new Error('Una tarea no puede estar relacionada consigo misma.');
    return [...new Set(valor)];
};
exports.validarRelacionadas = validarRelacionadas;
/** Igual que validarFecha, pero permite que no haya fecha. */
const validarFechaOpcional = (fecha, nombre) => fecha === undefined ? undefined : (0, exports.validarFecha)(fecha, nombre);
exports.validarFechaOpcional = validarFechaOpcional;
