"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sesion = void 0;
/**
 * Mantiene la lista de tareas actual mientras corre la app y la guarda en disco con cada cambio.
 * La lista en sí es inmutable: este es el único punto que cambia de valor.
 */
class Sesion {
    repositorio;
    reloj;
    lista;
    /**
     * @param repositorio Archivo donde se guardan las tareas (se leen al crear la sesión).
     * @param reloj Devuelve la fecha actual; se puede reemplazar en pruebas.
     * @throws Error si el archivo de tareas está dañado.
     */
    constructor(repositorio, reloj = () => new Date()) {
        this.repositorio = repositorio;
        this.reloj = reloj;
        this.lista = repositorio.cargar();
    }
    /** Lista de tareas actual. */
    tareas() {
        return this.lista;
    }
    /** Fecha y hora actuales. */
    ahora() {
        return this.reloj();
    }
    /**
     * Aplica un cambio a la lista y lo guarda en disco.
     * @param cambio Función que recibe la lista actual y devuelve la nueva.
     */
    actualizar(cambio) {
        const nueva = cambio(this.lista);
        this.repositorio.guardar(nueva);
        this.lista = nueva;
    }
}
exports.Sesion = Sesion;
