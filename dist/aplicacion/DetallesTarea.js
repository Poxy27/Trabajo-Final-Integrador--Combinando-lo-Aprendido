"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DetallesTarea = void 0;
const consultas_1 = require("../operaciones/consultas");
const entradas_1 = require("../presentacion/entradas");
const formato_1 = require("../presentacion/formato");
/** Muestra todos los datos de una tarea y permite editarla o eliminarla. */
class DetallesTarea {
    consola;
    sesion;
    edicion;
    constructor(consola, sesion, edicion) {
        this.consola = consola;
        this.sesion = sesion;
        this.edicion = edicion;
    }
    /**
     * Muestra la tarea y espera una acción. Se vuelve a mostrar con los datos actualizados
     * después de editar; termina si la persona vuelve o la tarea ya no existe.
     * @param id ID de la tarea a mostrar.
     */
    async mostrar(id) {
        const tarea = this.sesion.tareas().buscarPorId(id);
        if (tarea === undefined)
            return;
        const relacionadas = (0, consultas_1.tareasRelacionadas)(tarea)(this.sesion.tareas().tareas);
        this.consola.escribir(`Esta es la tarea que elegiste.\n\n${(0, formato_1.formatearDetalle)(tarea, relacionadas)}\n`);
        this.consola.escribir('Si deseas editarla, presiona E; para eliminarla, X; o presiona 0 para volver.');
        const entrada = (await this.consola.leer('> ')).trim().toUpperCase();
        if (entrada === '0')
            return;
        const acciones = new Map([
            ['E', () => this.edicion.editar(id)],
            ['X', () => this.eliminar(tarea)],
        ]);
        const accion = acciones.get(entrada);
        if (accion === undefined) {
            this.consola.escribir('Opción inválida. Elige E, X o 0.\n');
        }
        else {
            await accion();
        }
        return this.mostrar(id);
    }
    async eliminar(tarea) {
        const confirmada = await this.consola.preguntar(`¿Seguro que deseas eliminar "${tarea.titulo}"? [S/N]: `, entradas_1.interpretarConfirmacion);
        if (!confirmada)
            return;
        this.sesion.actualizar((lista) => lista.eliminar(tarea.id));
        this.consola.escribir('\n¡Tarea eliminada!\n');
        await this.consola.pausar();
    }
}
exports.DetallesTarea = DetallesTarea;
