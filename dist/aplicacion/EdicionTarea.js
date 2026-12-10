"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EdicionTarea = void 0;
const Dificultad_1 = require("../modelo/Dificultad");
const Estado_1 = require("../modelo/Estado");
const entradas_1 = require("../presentacion/entradas");
const formato_1 = require("../presentacion/formato");
/** Convierte las respuestas en cambios, dejando afuera lo que se debe mantener. */
const aCambios = (r) => ({
    ...(r.titulo !== entradas_1.MANTENER && { titulo: r.titulo }),
    ...(r.descripcion !== entradas_1.MANTENER && { descripcion: r.descripcion }),
    ...(r.estado !== entradas_1.MANTENER && { estado: r.estado }),
    ...(r.dificultad !== entradas_1.MANTENER && { dificultad: r.dificultad }),
    ...(r.vencimiento !== entradas_1.MANTENER && { vencimiento: r.vencimiento }),
    ...(r.relacionadas !== entradas_1.MANTENER && { relacionadas: r.relacionadas }),
});
/** Formulario para editar una tarea existente. */
class EdicionTarea {
    consola;
    sesion;
    constructor(consola, sesion) {
        this.consola = consola;
        this.sesion = sesion;
    }
    /**
     * Pide los datos nuevos y guarda los cambios. La creación no se puede editar.
     * @param id ID de la tarea a editar.
     */
    async editar(id) {
        const tarea = this.sesion.tareas().buscarPorId(id);
        if (tarea === undefined)
            return;
        this.consola.escribir(`Estas editando la tarea ${tarea.titulo}.\n\n` +
            '- Si deseas mantener los valores de un atributo, simplemente dejalo en blanco.\n' +
            '- Si deseas dejar en blanco un atributo, escribe un espacio.\n');
        const cambios = aCambios(await this.pedirRespuestas(tarea));
        if (Object.keys(cambios).length === 0) {
            this.consola.escribir('\nNo se modificó ningún dato.\n');
        }
        else {
            this.sesion.actualizar((lista) => lista.editar(id, cambios, this.sesion.ahora()));
            this.consola.escribir('\n¡Datos guardados!\n');
        }
        await this.consola.pausar();
    }
    async pedirRespuestas(tarea) {
        const titulo = await this.consola.preguntar('1. Ingresa el Título: ', (0, entradas_1.interpretarEdicion)(entradas_1.interpretarTitulo, (0, entradas_1.fallo)('El título no puede quedar en blanco.')));
        const descripcion = await this.consola.preguntar('2. Ingresa la descripción: ', (0, entradas_1.interpretarEdicion)(entradas_1.interpretarDescripcion, (0, entradas_1.exito)(undefined)));
        const estado = await this.consola.preguntar('3. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ', (0, entradas_1.interpretarEdicion)(entradas_1.interpretarEstado, (0, entradas_1.exito)(Estado_1.PENDIENTE)));
        const dificultad = await this.consola.preguntar('4. Dificultad ([1] / [2] / [3]): ', (0, entradas_1.interpretarEdicion)(entradas_1.interpretarDificultad, (0, entradas_1.exito)(Dificultad_1.FACIL)));
        const vencimiento = await this.consola.preguntar('5. Vencimiento (dd/mm/aaaa): ', (0, entradas_1.interpretarEdicion)(entradas_1.interpretarFecha, (0, entradas_1.exito)(undefined)));
        const relacionadas = await this.pedirRelacionadas(tarea);
        return { titulo, descripcion, estado, dificultad, vencimiento, relacionadas };
    }
    /** Muestra las demás tareas numeradas y pide cuáles se relacionan. Sin otras tareas, no pregunta. */
    async pedirRelacionadas(tarea) {
        const otras = this.sesion.tareas().tareas.filter((otra) => otra.id !== tarea.id);
        if (otras.length === 0)
            return entradas_1.MANTENER;
        this.consola.escribir(`\nTareas disponibles para relacionar:\n${(0, formato_1.formatearListado)(otras)}\n`);
        const aIds = (texto) => {
            const numeros = (0, entradas_1.interpretarNumeros)(texto, otras.length);
            return numeros.valido ? (0, entradas_1.exito)(numeros.valor.map((numero) => otras[numero - 1].id)) : numeros;
        };
        return this.consola.preguntar('6. Relacionadas (números separados por coma): ', (0, entradas_1.interpretarEdicion)(aIds, (0, entradas_1.exito)([])));
    }
}
exports.EdicionTarea = EdicionTarea;
