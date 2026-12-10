"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PantallaEstadisticas = void 0;
const formato_1 = require("../presentacion/formato");
/** Muestra las estadísticas de las tareas. */
class PantallaEstadisticas {
    consola;
    sesion;
    constructor(consola, sesion) {
        this.consola = consola;
        this.sesion = sesion;
    }
    /** Muestra las estadísticas y espera a que la persona continúe. */
    async ejecutar() {
        this.consola.escribir(`${(0, formato_1.formatearEstadisticas)(this.sesion.tareas().tareas)}\n`);
        await this.consola.pausar();
    }
}
exports.PantallaEstadisticas = PantallaEstadisticas;
