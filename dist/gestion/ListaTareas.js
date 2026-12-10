"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListaTareas = void 0;
/**
 * Colección inmutable de tareas.
 * Cada operación devuelve una lista nueva y no modifica la original.
 * La eliminación es física (hard delete): la tarea desaparece de la lista
 * y también de las relacionadas de las demás tareas.
 */
class ListaTareas {
    tareas;
    /** @param tareas Tareas iniciales (se copian). */
    constructor(tareas = []) {
        this.tareas = Object.freeze([...tareas]);
        Object.freeze(this);
    }
    /**
     * Busca una tarea por su ID.
     * @returns La tarea, o undefined si no existe.
     */
    buscarPorId(id) {
        return this.tareas.find((tarea) => tarea.id === id);
    }
    /**
     * Devuelve una lista con la tarea agregada.
     * @throws Error si ya existe una tarea con ese ID.
     */
    agregar(tarea) {
        if (this.buscarPorId(tarea.id))
            throw new Error(`Ya existe una tarea con ID ${tarea.id}.`);
        return new ListaTareas([...this.tareas, tarea]);
    }
    /**
     * Devuelve una lista con la tarea editada.
     * @param id ID de la tarea a editar.
     * @param cambios Atributos a modificar.
     * @param ahora Fecha de la edición.
     * @throws Error si la tarea no existe.
     */
    editar(id, cambios, ahora) {
        this.exigirExistencia(id);
        return new ListaTareas(this.tareas.map((tarea) => (tarea.id === id ? tarea.modificar(cambios, ahora) : tarea)));
    }
    /**
     * Devuelve una lista sin la tarea indicada.
     * @throws Error si la tarea no existe.
     */
    eliminar(id) {
        this.exigirExistencia(id);
        return new ListaTareas(this.tareas.filter((tarea) => tarea.id !== id).map((tarea) => tarea.desrelacionar(id)));
    }
    exigirExistencia(id) {
        if (!this.buscarPorId(id))
            throw new Error(`No existe una tarea con ID ${id}.`);
    }
}
exports.ListaTareas = ListaTareas;
