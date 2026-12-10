"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ordenarPor = exports.ORDEN_INICIAL = exports.CRITERIOS_ORDEN = exports.porDificultad = exports.porCreacion = exports.porVencimiento = exports.porTitulo = void 0;
/** Alfabético ascendente (ignora mayúsculas y tildes). */
const porTitulo = (a, b) => a.titulo.localeCompare(b.titulo, 'es', { sensitivity: 'base' });
exports.porTitulo = porTitulo;
/** Vencimiento ascendente; las tareas sin vencimiento van al final. */
const porVencimiento = (a, b) => {
    if (a.vencimiento === undefined && b.vencimiento === undefined)
        return 0;
    if (a.vencimiento === undefined)
        return 1;
    if (b.vencimiento === undefined)
        return -1;
    return a.vencimiento.getTime() - b.vencimiento.getTime();
};
exports.porVencimiento = porVencimiento;
/** Creación ascendente (la más antigua primero). */
const porCreacion = (a, b) => a.creacion.getTime() - b.creacion.getTime();
exports.porCreacion = porCreacion;
/** Dificultad ascendente (de fácil a difícil). */
const porDificultad = (a, b) => a.dificultad.nivel - b.dificultad.nivel;
exports.porDificultad = porDificultad;
const ordenPorTitulo = { etiqueta: 'Título', comparador: exports.porTitulo };
const ordenPorVencimiento = {
    etiqueta: 'Fecha de vencimiento',
    comparador: exports.porVencimiento,
};
const ordenPorCreacion = { etiqueta: 'Fecha de creación', comparador: exports.porCreacion };
const ordenPorDificultad = { etiqueta: 'Dificultad', comparador: exports.porDificultad };
/** Criterios disponibles (única fuente de verdad para el menú). */
exports.CRITERIOS_ORDEN = [
    ordenPorTitulo,
    ordenPorVencimiento,
    ordenPorCreacion,
    ordenPorDificultad,
];
/** Orden con el que se muestran las tareas hasta que la persona elige otro. */
exports.ORDEN_INICIAL = ordenPorCreacion;
/**
 * Crea una transformación que ordena una copia de las tareas con el comparador dado.
 * @param comparador Regla de orden.
 */
const ordenarPor = (comparador) => (tareas) => [...tareas].sort(comparador);
exports.ordenarPor = ordenarPor;
