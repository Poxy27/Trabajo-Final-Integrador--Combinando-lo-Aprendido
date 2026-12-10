"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BusquedaTareas = void 0;
const filtros_1 = require("../operaciones/filtros");
const entradas_1 = require("../presentacion/entradas");
/** Busca tareas cuyo título contenga el texto ingresado. */
class BusquedaTareas {
    consola;
    listado;
    constructor(consola, listado) {
        this.consola = consola;
        this.listado = listado;
    }
    /** Pide el texto a buscar y muestra las tareas cuyo título lo contiene. */
    async ejecutar() {
        const texto = await this.consola.preguntar('Introduce el título de una Tarea para buscarla:\n> ', entradas_1.interpretarTextoNoVacio);
        this.consola.escribir();
        await this.listado.mostrar({
            encabezado: 'Estas son las tareas relacionadas con la búsqueda.',
            mensajeVacio: 'No hay tareas relacionadas con la búsqueda.',
            filtro: (0, filtros_1.filtrarPor)((0, filtros_1.tituloContiene)(texto)),
        });
    }
}
exports.BusquedaTareas = BusquedaTareas;
