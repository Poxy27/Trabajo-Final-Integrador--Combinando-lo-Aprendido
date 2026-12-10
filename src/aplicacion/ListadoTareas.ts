import { CRITERIOS_ORDEN, CriterioOrden, ORDEN_INICIAL, ordenarPor } from '../operaciones/ordenamiento';
import { pipe } from '../operaciones/composicion';
import { Transformacion } from '../operaciones/tipos';
import { Consola } from '../presentacion/Consola';
import { exito, interpretarNumero } from '../presentacion/entradas';
import { formatearListado, formatearOpciones } from '../presentacion/formato';
import { DetallesTarea } from './DetallesTarea';
import { Sesion } from './Sesion';

/** Qué tareas listar y con qué textos. */
export interface VistaListado {
  readonly encabezado: string;
  readonly mensajeVacio: string;
  readonly filtro: Transformacion;
}

/** Lista tareas numeradas, permite cambiar el orden y abrir los detalles de una. */
export class ListadoTareas {
  constructor(
    private readonly consola: Consola,
    private readonly sesion: Sesion,
    private readonly detalles: DetallesTarea,
  ) {}

  /**
   * Muestra la vista. Se recalcula cada vez que se vuelve, para reflejar ediciones y eliminaciones.
   * @param vista Filtro y textos del listado.
   * @param criterio Orden actual.
   */
  async mostrar(vista: VistaListado, criterio: CriterioOrden = ORDEN_INICIAL): Promise<void> {
    const tareas = pipe(vista.filtro, ordenarPor(criterio.comparador))(this.sesion.tareas().tareas);
    if (tareas.length === 0) {
      this.consola.escribir(`${vista.mensajeVacio}\n`);
      return this.consola.pausar();
    }
    this.consola.escribir(`${vista.encabezado} (orden: ${criterio.etiqueta})\n\n${formatearListado(tareas)}\n`);
    this.consola.escribir('¿Deseas ver los detalles de alguna?');
    this.consola.escribir('Introduce el número para verla, O para cambiar el orden o 0 para volver.');
    const entrada = (await this.consola.leer('> ')).trim().toUpperCase();
    if (entrada === '0') return;
    if (entrada === 'O') return this.mostrar(vista, await this.elegirCriterio());
    const numero = interpretarNumero(entrada, tareas.length);
    if (!numero.valido) {
      this.consola.escribir(`Opción inválida. ${numero.error}\n`);
      return this.mostrar(vista, criterio);
    }
    await this.detalles.mostrar(tareas[numero.valor - 1].id);
    return this.mostrar(vista, criterio);
  }

  private elegirCriterio(): Promise<CriterioOrden> {
    const opciones = CRITERIOS_ORDEN.map((criterio, indice) => ({
      tecla: String(indice + 1),
      etiqueta: criterio.etiqueta,
    }));
    this.consola.escribir(`\n¿Cómo deseas ordenar las tareas?\n\n${formatearOpciones(opciones)}\n`);
    return this.consola.preguntar('> ', (texto) => {
      const numero = interpretarNumero(texto, CRITERIOS_ORDEN.length);
      return numero.valido ? exito(CRITERIOS_ORDEN[numero.valor - 1]) : numero;
    });
  }
}
