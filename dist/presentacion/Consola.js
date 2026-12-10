"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Consola = void 0;
const node_readline_1 = require("node:readline");
const MENSAJE_ENTRADA_CERRADA = 'La entrada de datos se cerró.';
/**
 * Interacción con la persona por consola. Es el único lugar que toca stdin y stdout.
 * Guarda las líneas recibidas para no perder ninguna si llegan antes de pedirlas.
 */
class Consola {
    interfaz = (0, node_readline_1.createInterface)({ input: process.stdin });
    lineasRecibidas = [];
    lector;
    cerrada = false;
    constructor() {
        this.interfaz.on('line', (linea) => this.recibir(linea));
        this.interfaz.on('close', () => this.terminar());
    }
    /** Muestra un texto seguido de un salto de línea. */
    escribir(texto = '') {
        console.log(texto);
    }
    /**
     * Muestra la pregunta y espera una línea escrita por la persona.
     * @throws Error si la entrada de datos se cerró.
     */
    leer(pregunta) {
        process.stdout.write(pregunta);
        const linea = this.lineasRecibidas.shift();
        if (linea !== undefined)
            return Promise.resolve(linea);
        if (this.cerrada)
            return Promise.reject(new Error(MENSAJE_ENTRADA_CERRADA));
        return new Promise((resolver, rechazar) => {
            this.lector = { resolver, rechazar };
        });
    }
    /**
     * Repite la pregunta hasta que la respuesta sea válida.
     * @param interpretar Convierte el texto escrito en un valor o en un mensaje de error.
     */
    async preguntar(pregunta, interpretar) {
        const respuesta = interpretar(await this.leer(pregunta));
        if (respuesta.valido)
            return respuesta.valor;
        this.escribir(`  Error: ${respuesta.error}`);
        return this.preguntar(pregunta, interpretar);
    }
    /** Espera a que la persona presione Enter. */
    async pausar() {
        await this.leer('Presiona Enter para continuar...');
        this.escribir();
    }
    /** Libera la entrada para que el programa pueda terminar. */
    cerrar() {
        this.interfaz.close();
    }
    recibir(linea) {
        if (this.lector === undefined) {
            this.lineasRecibidas.push(linea);
            return;
        }
        const { resolver } = this.lector;
        this.lector = undefined;
        resolver(linea);
    }
    terminar() {
        this.cerrada = true;
        this.lector?.rechazar(new Error(MENSAJE_ENTRADA_CERRADA));
        this.lector = undefined;
    }
}
exports.Consola = Consola;
