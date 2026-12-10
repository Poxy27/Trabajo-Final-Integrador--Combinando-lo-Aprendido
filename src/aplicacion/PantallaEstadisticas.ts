import { Consola } from '../presentacion/Consola';
import { formatearEstadisticas } from '../presentacion/formato';
import { Pantalla } from '../presentacion/Pantalla';
import { Sesion } from './Sesion';

/** Muestra las estadísticas de las tareas. */
export class PantallaEstadisticas implements Pantalla {
  constructor(
    private readonly consola: Consola,
    private readonly sesion: Sesion,
  ) {}

  /** Muestra las estadísticas y espera a que la persona continúe. */
  async ejecutar(): Promise<void> {
    this.consola.escribir(`${formatearEstadisticas(this.sesion.tareas().tareas)}\n`);
    await this.consola.pausar();
  }
}
