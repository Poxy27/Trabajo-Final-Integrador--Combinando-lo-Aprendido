"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsultaRelacionadas = void 0;
const consultas_1 = require("../operaciones/consultas");
const entradas_1 = require("../presentacion/entradas");
const formato_1 = require("../presentacion/formato");
/** Pide elegir una tarea y lista las tareas relacionadas con ella. */
class ConsultaRelacionadas {
    consola;
    sesion;
    listado;
    constructor(consola, sesion, listado) {
        this.consola = consola;
        this.sesion = sesion;
        this.listado = listado;
    }
    /** Pide elegir una tarea y muestra las tareas relacionadas con ella. */
    async ejecutar() {
        const elegida = await this.elegirTarea();
        if (elegida === undefined)
            return;
        await this.listado.mostrar({
            encabezado: `Estas son las tareas relacionadas con "${elegida.titulo}".`,
            mensajeVacio: 'Esa tarea no tiene tareas relacionadas.',
            filtro: (tareas) => {
                const actual = tareas.find((tarea) => tarea.id === elegida.id);
                return actual === undefined ? [] : (0, consultas_1.tareasRelacionadas)(actual)(tareas);
            },
        });
    }
    /** Devuelve la tarea elegida, o undefined si no hay tareas o la persona vuelve (0). */
    async elegirTarea() {
        const tareas = this.sesion.tareas().tareas;
        if (tareas.length === 0) {
            this.consola.escribir('No hay tareas para mostrar.\n');
            await this.consola.pausar();
            return undefined;
        }
        this.consola.escribir(`¿De cuál tarea deseas ver las relacionadas?\n\n${(0, formato_1.formatearListado)(tareas)}\n`);
        this.consola.escribir('Introduce el número de la tarea o 0 para volver.');
        const numero = await this.consola.preguntar('> ', (texto) => (0, entradas_1.interpretarNumero)(texto, tareas.length, 0));
        return numero === 0 ? undefined : tareas[numero - 1];
    }
}
exports.ConsultaRelacionadas = ConsultaRelacionadas;
