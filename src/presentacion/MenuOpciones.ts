import { Consola } from './Consola';
import { formatearOpciones } from './formato';
import { Pantalla } from './Pantalla';

/** Opción de un menú: la tecla que se escribe, su texto y la pantalla que abre. */
export interface OpcionMenu {
  readonly tecla: string;
  readonly etiqueta: string;
  readonly pantalla: Pantalla;
}

/** Configuración de un menú. */
export interface ConfigMenu {
  /** Texto que va arriba de las opciones. */
  readonly encabezado: string;
  /** Opciones del menú (la de salida, con la tecla 0, se agrega sola). */
  readonly opciones: readonly OpcionMenu[];
  /** Texto de la opción 0 (por defecto, "Volver."). */
  readonly etiquetaSalida?: string;
}

const TECLA_SALIDA = '0';

/**
 * Menú numerado genérico. Valida la entrada, abre la pantalla elegida y vuelve a mostrarse
 * hasta que la persona elige la opción de salida (0).
 */
export class MenuOpciones implements Pantalla {
  /**
   * @param consola Consola donde se muestra el menú.
   * @param config Encabezado, opciones y texto de salida.
   */
  constructor(
    private readonly consola: Consola,
    private readonly config: ConfigMenu,
  ) {}

  /** Muestra el menú y atiende opciones hasta que la persona elige salir. */
  async ejecutar(): Promise<void> {
    const salida = { tecla: TECLA_SALIDA, etiqueta: this.config.etiquetaSalida ?? 'Volver.' };
    const todas = [...this.config.opciones, salida];
    this.consola.escribir(`${this.config.encabezado}\n\n${formatearOpciones(todas)}\n`);
    const entrada = (await this.consola.leer('> ')).trim().toUpperCase();
    if (entrada === TECLA_SALIDA) return;
    const elegida = this.config.opciones.find((opcion) => opcion.tecla === entrada);
    if (elegida === undefined) {
      this.consola.escribir('Opción inválida. Elige una de las opciones del menú.\n');
      return this.ejecutar();
    }
    await elegida.pantalla.ejecutar();
    return this.ejecutar();
  }
}
