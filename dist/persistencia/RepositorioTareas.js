"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RepositorioTareas = void 0;
const node_fs_1 = require("node:fs");
const ListaTareas_1 = require("../gestion/ListaTareas");
const conversor_1 = require("./conversor");
/**
 * Lee y escribe la lista de tareas en un archivo JSON.
 * Es el único lugar que toca el disco; la conversión está en conversor.ts.
 */
class RepositorioTareas {
    ruta;
    /** @param ruta Archivo donde se guardan las tareas. */
    constructor(ruta = 'tareas.json') {
        this.ruta = ruta;
    }
    /**
     * Carga las tareas del archivo. Si no existe, devuelve una lista vacía.
     * @throws Error si el archivo está dañado o tiene datos inválidos.
     */
    cargar() {
        return (0, node_fs_1.existsSync)(this.ruta)
            ? (0, conversor_1.deserializarLista)((0, node_fs_1.readFileSync)(this.ruta, 'utf-8'))
            : new ListaTareas_1.ListaTareas();
    }
    /** Guarda la lista completa en el archivo (reemplaza su contenido). */
    guardar(lista) {
        (0, node_fs_1.writeFileSync)(this.ruta, (0, conversor_1.serializarLista)(lista), 'utf-8');
    }
}
exports.RepositorioTareas = RepositorioTareas;
