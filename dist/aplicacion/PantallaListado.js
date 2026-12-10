"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PantallaListado = void 0;
/** Pantalla que muestra un listado de tareas ya configurado (para usarlo como opción de menú). */
class PantallaListado {
    listado;
    vista;
    constructor(listado, vista) {
        this.listado = listado;
        this.vista = vista;
    }
    /** Muestra el listado ya configurado. */
    ejecutar() {
        return this.listado.mostrar(this.vista);
    }
}
exports.PantallaListado = PantallaListado;
