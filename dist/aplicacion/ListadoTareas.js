"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListadoTareas = void 0;
const ordenamiento_1 = require("../operaciones/ordenamiento");
const composicion_1 = require("../operaciones/composicion");
const entradas_1 = require("../presentacion/entradas");
const formato_1 = require("../presentacion/formato");
/** Lista tareas numeradas, permite cambiar el orden y abrir los detalles de una. */
class ListadoTareas {
    consola;
    sesion;
    detalles;
    constructor(consola, sesion, detalles) {
        this.consola = consola;
        this.sesion = sesion;
        this.detalles = detalles;
    }
    /**
     * Muestra la vista. Se recalcula cada vez que se vuelve, para reflejar ediciones y eliminaciones.
     * @param vista Filtro y textos del listado.
     * @param criterio Orden actual.
     */
    async mostrar(vista, criterio = ordenamiento_1.ORDEN_INICIAL) {
        const tareas = (0, composicion_1.pipe)(vista.filtro, (0, ordenamiento_1.ordenarPor)(criterio.comparador))(this.sesion.tareas().tareas);
        if (tareas.length === 0) {
            this.consola.escribir(`${vista.mensajeVacio}\n`);
            return this.consola.pausar();
        }
        this.consola.escribir(`${vista.encabezado} (orden: ${criterio.etiqueta})\n\n${(0, formato_1.formatearListado)(tareas)}\n`);
        this.consola.escribir('¿Deseas ver los detalles de alguna?');
        this.consola.escribir('Introduce el número para verla, O para cambiar el orden o 0 para volver.');
        const entrada = (await this.consola.leer('> ')).trim().toUpperCase();
        if (entrada === '0')
            return;
        if (entrada === 'O')
            return this.mostrar(vista, await this.elegirCriterio());
        const numero = (0, entradas_1.interpretarNumero)(entrada, tareas.length);
        if (!numero.valido) {
            this.consola.escribir(`Opción inválida. ${numero.error}\n`);
            return this.mostrar(vista, criterio);
        }
        await this.detalles.mostrar(tareas[numero.valor - 1].id);
        return this.mostrar(vista, criterio);
    }
    elegirCriterio() {
        const opciones = ordenamiento_1.CRITERIOS_ORDEN.map((criterio, indice) => ({
            tecla: String(indice + 1),
            etiqueta: criterio.etiqueta,
        }));
        this.consola.escribir(`\n¿Cómo deseas ordenar las tareas?\n\n${(0, formato_1.formatearOpciones)(opciones)}\n`);
        return this.consola.preguntar('> ', (texto) => {
            const numero = (0, entradas_1.interpretarNumero)(texto, ordenamiento_1.CRITERIOS_ORDEN.length);
            return numero.valido ? (0, entradas_1.exito)(ordenamiento_1.CRITERIOS_ORDEN[numero.valor - 1]) : numero;
        });
    }
}
exports.ListadoTareas = ListadoTareas;
