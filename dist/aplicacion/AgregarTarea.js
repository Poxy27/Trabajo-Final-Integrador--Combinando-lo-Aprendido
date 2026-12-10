"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgregarTarea = void 0;
const Dificultad_1 = require("../modelo/Dificultad");
const Estado_1 = require("../modelo/Estado");
const entradas_1 = require("../presentacion/entradas");
/** Formulario para agregar una tarea nueva, un atributo por vez. */
class AgregarTarea {
    consola;
    sesion;
    fabrica;
    constructor(consola, sesion, fabrica) {
        this.consola = consola;
        this.sesion = sesion;
        this.fabrica = fabrica;
    }
    /** Pide cada dato por separado, crea la tarea y la guarda. */
    async ejecutar() {
        this.consola.escribir('Estas creando una nueva tarea.\n');
        const titulo = await this.consola.preguntar('1. Ingresa el Título: ', entradas_1.interpretarTitulo);
        const descripcion = await this.consola.preguntar('2. Ingresa la descripción: ', (0, entradas_1.conValorPorDefecto)(entradas_1.interpretarDescripcion, undefined));
        const estado = await this.consola.preguntar('3. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ', (0, entradas_1.conValorPorDefecto)(entradas_1.interpretarEstado, Estado_1.PENDIENTE));
        const dificultad = await this.consola.preguntar('4. Dificultad ([1] / [2] / [3]): ', (0, entradas_1.conValorPorDefecto)(entradas_1.interpretarDificultad, Dificultad_1.FACIL));
        const vencimiento = await this.consola.preguntar('5. Vencimiento (dd/mm/aaaa): ', (0, entradas_1.conValorPorDefecto)(entradas_1.interpretarFecha, undefined));
        this.sesion.actualizar((lista) => lista.agregar(this.fabrica.crear({ titulo, descripcion, estado, dificultad, vencimiento })));
        this.consola.escribir('\n¡Datos guardados!\n');
        await this.consola.pausar();
    }
}
exports.AgregarTarea = AgregarTarea;
