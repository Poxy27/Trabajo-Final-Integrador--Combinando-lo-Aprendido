"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FabricaTareas = void 0;
const node_crypto_1 = require("node:crypto");
const Tarea_1 = require("../modelo/Tarea");
/**
 * Crea tareas nuevas. Es el único lugar que depende del azar (UUID) y del reloj,
 * y los recibe por parámetro para poder reemplazarlos en pruebas.
 */
class FabricaTareas {
    generarId;
    obtenerFecha;
    /**
     * @param generarId Función que produce un ID único (por defecto, UUID v4).
     * @param obtenerFecha Función que devuelve la fecha actual.
     */
    constructor(generarId = node_crypto_1.randomUUID, obtenerFecha = () => new Date()) {
        this.generarId = generarId;
        this.obtenerFecha = obtenerFecha;
    }
    /**
     * Crea una tarea con ID nuevo y fecha de creación actual.
     * @throws Error si algún dato no es válido.
     */
    crear(datos) {
        return new Tarea_1.Tarea({ ...datos, id: this.generarId(), creacion: this.obtenerFecha() });
    }
}
exports.FabricaTareas = FabricaTareas;
