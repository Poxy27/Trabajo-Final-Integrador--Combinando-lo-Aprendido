import { Tarea } from '../modelo/Tarea';
import { tareasRelacionadas } from '../operaciones/consultas';
import { Consola } from '../presentacion/Consola';
import { interpretarNumero } from '../presentacion/entradas';
import { formatearListado } from '../presentacion/formato';
import { Pantalla } from '../presentacion/Pantalla';
import { ListadoTareas } from './ListadoTareas';
import { Sesion } from './Sesion';

/** Pide elegir una tarea y lista las tareas relacionadas con ella. */
export class ConsultaRelacionadas implements Pantalla {
  constructor(
    private readonly consola: Consola,
    private readonly sesion: Sesion,
    private readonly listado: ListadoTareas,
  ) {}

  /** Pide elegir una tarea y muestra las tareas relacionadas con ella. */
  async ejecutar(): Promise<void> {
    const elegida = await this.elegirTarea();
    if (elegida === undefined) return;
    await this.listado.mostrar({
      encabezado: `Estas son las tareas relacionadas con "${elegida.titulo}".`,
      mensajeVacio: 'Esa tarea no tiene tareas relacionadas.',
      filtro: (tareas) => {
        const actual = tareas.find((tarea) => tarea.id === elegida.id);
        return actual === undefined ? [] : tareasRelacionadas(actual)(tareas);
      },
    });
  }

  /** Devuelve la tarea elegida, o undefined si no hay tareas o la persona vuelve (0). */
  private async elegirTarea(): Promise<Tarea | undefined> {
    const tareas = this.sesion.tareas().tareas;
    if (tareas.length === 0) {
      this.consola.escribir('No hay tareas para mostrar.\n');
      await this.consola.pausar();
      return undefined;
    }
    this.consola.escribir(`¿De cuál tarea deseas ver las relacionadas?\n\n${formatearListado(tareas)}\n`);
    this.consola.escribir('Introduce el número de la tarea o 0 para volver.');
    const numero = await this.consola.preguntar('> ', (texto) =>
      interpretarNumero(texto, tareas.length, 0),
    );
    return numero === 0 ? undefined : tareas[numero - 1];
  }
}
