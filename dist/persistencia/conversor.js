"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deserializarLista = exports.serializarLista = exports.dePlana = exports.aPlana = void 0;
const ListaTareas_1 = require("../gestion/ListaTareas");
const Dificultad_1 = require("../modelo/Dificultad");
const Estado_1 = require("../modelo/Estado");
const Tarea_1 = require("../modelo/Tarea");
const validaciones_1 = require("../modelo/validaciones");
/** Convierte una Tarea a su forma guardable. */
const aPlana = (tarea) => ({
    id: tarea.id,
    titulo: tarea.titulo,
    descripcion: tarea.descripcion,
    estado: tarea.estado.codigo,
    dificultad: tarea.dificultad.nivel,
    creacion: tarea.creacion.toISOString(),
    ultimaEdicion: tarea.ultimaEdicion.toISOString(),
    vencimiento: tarea.vencimiento?.toISOString(),
    relacionadas: [...tarea.relacionadas],
});
exports.aPlana = aPlana;
const exigirRegistro = (valor) => {
    if (typeof valor !== 'object' || valor === null || Array.isArray(valor)) {
        throw new Error('El archivo contiene un registro de tarea inválido.');
    }
    return valor;
};
const leerEstado = (valor) => {
    const estado = typeof valor === 'string' ? (0, Estado_1.buscarEstado)(valor) : undefined;
    if (!estado)
        throw new Error(`Estado inválido en el archivo: ${String(valor)}.`);
    return estado;
};
const leerDificultad = (valor) => {
    const dificultad = typeof valor === 'number' ? (0, Dificultad_1.buscarDificultad)(valor) : undefined;
    if (!dificultad)
        throw new Error(`Dificultad inválida en el archivo: ${String(valor)}.`);
    return dificultad;
};
const leerFecha = (valor, nombre) => (0, validaciones_1.validarFecha)(typeof valor === 'string' ? new Date(valor) : valor, nombre);
const leerFechaOpcional = (valor, nombre) => valor === undefined ? undefined : leerFecha(valor, nombre);
/**
 * Reconstruye una Tarea desde un registro leído del archivo, validando cada dato.
 * @throws Error si el registro es inválido.
 */
const dePlana = (valor) => {
    const registro = exigirRegistro(valor);
    return new Tarea_1.Tarea({
        id: registro.id, // Tarea valida el tipo en tiempo de ejecución
        titulo: registro.titulo,
        descripcion: registro.descripcion,
        estado: leerEstado(registro.estado),
        dificultad: leerDificultad(registro.dificultad),
        creacion: leerFecha(registro.creacion, 'creación'),
        ultimaEdicion: leerFechaOpcional(registro.ultimaEdicion, 'última edición'),
        vencimiento: leerFechaOpcional(registro.vencimiento, 'vencimiento'),
        relacionadas: registro.relacionadas,
    });
};
exports.dePlana = dePlana;
const parsearJson = (texto) => {
    try {
        return JSON.parse(texto);
    }
    catch {
        throw new Error('El archivo de tareas está dañado: no es un JSON válido.');
    }
};
/** Convierte una lista de tareas a texto JSON. */
const serializarLista = (lista) => JSON.stringify(lista.tareas.map(exports.aPlana), null, 2);
exports.serializarLista = serializarLista;
/**
 * Convierte texto JSON en una lista de tareas. Un texto vacío da una lista vacía.
 * @throws Error si el JSON está dañado, no es una lista, o tiene tareas inválidas o con ID repetido.
 */
const deserializarLista = (texto) => {
    if (texto.trim().length === 0)
        return new ListaTareas_1.ListaTareas();
    const datos = parsearJson(texto);
    if (!Array.isArray(datos))
        throw new Error('El archivo debe contener una lista de tareas.');
    return datos.map(exports.dePlana).reduce((lista, tarea) => lista.agregar(tarea), new ListaTareas_1.ListaTareas());
};
exports.deserializarLista = deserializarLista;
