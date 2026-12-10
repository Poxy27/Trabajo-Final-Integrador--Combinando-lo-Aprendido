"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenuOpciones = void 0;
const formato_1 = require("./formato");
const TECLA_SALIDA = '0';
/**
 * Menú numerado genérico. Valida la entrada, abre la pantalla elegida y vuelve a mostrarse
 * hasta que la persona elige la opción de salida (0).
 */
class MenuOpciones {
    consola;
    config;
    /**
     * @param consola Consola donde se muestra el menú.
     * @param config Encabezado, opciones y texto de salida.
     */
    constructor(consola, config) {
        this.consola = consola;
        this.config = config;
    }
    /** Muestra el menú y atiende opciones hasta que la persona elige salir. */
    async ejecutar() {
        const salida = { tecla: TECLA_SALIDA, etiqueta: this.config.etiquetaSalida ?? 'Volver.' };
        const todas = [...this.config.opciones, salida];
        this.consola.escribir(`${this.config.encabezado}\n\n${(0, formato_1.formatearOpciones)(todas)}\n`);
        const entrada = (await this.consola.leer('> ')).trim().toUpperCase();
        if (entrada === TECLA_SALIDA)
            return;
        const elegida = this.config.opciones.find((opcion) => opcion.tecla === entrada);
        if (elegida === undefined) {
            this.consola.escribir('Opción inválida. Elige una de las opciones del menú.\n');
            return this.ejecutar();
        }
        await elegida.pantalla.ejecutar();
        return this.ejecutar();
    }
}
exports.MenuOpciones = MenuOpciones;
