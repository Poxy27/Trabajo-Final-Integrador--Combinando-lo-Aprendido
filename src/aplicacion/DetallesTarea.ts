import { Tarea } from '../modelo/Tarea';
import { tareasRelacionadas } from '../operaciones/consultas';
import { Consola } from '../presentacion/Consola';
import { interpretarConfirmacion } from '../presentacion/entradas';
import { formatearDetalle } from '../presentacion/formato';
import { EdicionTarea } from './EdicionTarea';
import { Sesion } from './Sesion';

/** Muestra todos los datos de una tarea y permite editarla o eliminarla. */
export class DetallesTarea {
  constructor(
    private readonly consola: Consola,
    private readonly sesion: Sesion,
    private readonly edicion: EdicionTarea,
  ) {}

  /**
   * Muestra la tarea y espera una acción. Se vuelve a mostrar con los datos actualizados
   * después de editar; termina si la persona vuelve o la tarea ya no existe.
   * @param id ID de la tarea a mostrar.
   */
  async mostrar(id: string): Promise<void> {
    const tarea = this.sesion.tareas().buscarPorId(id);
    if (tarea === undefined) return;
    const relacionadas = tareasRelacionadas(tarea)(this.sesion.tareas().tareas);
    this.consola.escribir(`Esta es la tarea que elegiste.\n\n${formatearDetalle(tarea, relacionadas)}\n`);
    this.consola.escribir('Si deseas editarla, presiona E; para eliminarla, X; o presiona 0 para volver.');
    const entrada = (await this.consola.leer('> ')).trim().toUpperCase();
    if (entrada === '0') return;
    const acciones = new Map<string, () => Promise<void>>([
      ['E', () => this.edicion.editar(id)],
      ['X', () => this.eliminar(tarea)],
    ]);
    const accion = acciones.get(entrada);
    if (accion === undefined) {
      this.consola.escribir('Opción inválida. Elige E, X o 0.\n');
    } else {
      await accion();
    }
    return this.mostrar(id);
  }

  private async eliminar(tarea: Tarea): Promise<void> {
    const confirmada = await this.consola.preguntar(
      `¿Seguro que deseas eliminar "${tarea.titulo}"? [S/N]: `,
      interpretarConfirmacion,
    );
    if (!confirmada) return;
    this.sesion.actualizar((lista) => lista.eliminar(tarea.id));
    this.consola.escribir('\n¡Tarea eliminada!\n');
    await this.consola.pausar();
  }
}
