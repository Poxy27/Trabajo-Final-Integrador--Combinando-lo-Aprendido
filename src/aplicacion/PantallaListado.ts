import { Pantalla } from '../presentacion/Pantalla';
import { ListadoTareas, VistaListado } from './ListadoTareas';

/** Pantalla que muestra un listado de tareas ya configurado (para usarlo como opción de menú). */
export class PantallaListado implements Pantalla {
  constructor(
    private readonly listado: ListadoTareas,
    private readonly vista: VistaListado,
  ) {}

  /** Muestra el listado ya configurado. */
  ejecutar(): Promise<void> {
    return this.listado.mostrar(this.vista);
  }
}
