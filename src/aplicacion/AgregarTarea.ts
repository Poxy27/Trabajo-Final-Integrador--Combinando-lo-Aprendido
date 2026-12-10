import { FabricaTareas } from '../gestion/FabricaTareas';
import { FACIL } from '../modelo/Dificultad';
import { PENDIENTE } from '../modelo/Estado';
import { Consola } from '../presentacion/Consola';
import {
  conValorPorDefecto,
  interpretarDescripcion,
  interpretarDificultad,
  interpretarEstado,
  interpretarFecha,
  interpretarTitulo,
} from '../presentacion/entradas';
import { Pantalla } from '../presentacion/Pantalla';
import { Sesion } from './Sesion';

/** Formulario para agregar una tarea nueva, un atributo por vez. */
export class AgregarTarea implements Pantalla {
  constructor(
    private readonly consola: Consola,
    private readonly sesion: Sesion,
    private readonly fabrica: FabricaTareas,
  ) {}

  /** Pide cada dato por separado, crea la tarea y la guarda. */
  async ejecutar(): Promise<void> {
    this.consola.escribir('Estas creando una nueva tarea.\n');
    const titulo = await this.consola.preguntar('1. Ingresa el Título: ', interpretarTitulo);
    const descripcion = await this.consola.preguntar(
      '2. Ingresa la descripción: ',
      conValorPorDefecto(interpretarDescripcion, undefined),
    );
    const estado = await this.consola.preguntar(
      '3. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ',
      conValorPorDefecto(interpretarEstado, PENDIENTE),
    );
    const dificultad = await this.consola.preguntar(
      '4. Dificultad ([1] / [2] / [3]): ',
      conValorPorDefecto(interpretarDificultad, FACIL),
    );
    const vencimiento = await this.consola.preguntar(
      '5. Vencimiento (dd/mm/aaaa): ',
      conValorPorDefecto(interpretarFecha, undefined),
    );
    this.sesion.actualizar((lista) =>
      lista.agregar(this.fabrica.crear({ titulo, descripcion, estado, dificultad, vencimiento })),
    );
    this.consola.escribir('\n¡Datos guardados!\n');
    await this.consola.pausar();
  }
}
