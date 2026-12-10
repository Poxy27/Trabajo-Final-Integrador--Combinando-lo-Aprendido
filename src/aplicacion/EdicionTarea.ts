import { Dificultad, FACIL } from '../modelo/Dificultad';
import { Estado, PENDIENTE } from '../modelo/Estado';
import { CambiosTarea, Tarea } from '../modelo/Tarea';
import { Consola } from '../presentacion/Consola';
import {
  exito,
  fallo,
  interpretarDescripcion,
  interpretarDificultad,
  interpretarEdicion,
  interpretarEstado,
  interpretarFecha,
  interpretarNumeros,
  interpretarTitulo,
  MANTENER,
  Resultado,
} from '../presentacion/entradas';
import { formatearListado } from '../presentacion/formato';
import { Sesion } from './Sesion';

type Mantener = typeof MANTENER;

/** Respuestas del formulario: cada una es el valor nuevo o MANTENER. */
interface RespuestasEdicion {
  readonly titulo: string | Mantener;
  readonly descripcion: string | undefined | Mantener;
  readonly estado: Estado | Mantener;
  readonly dificultad: Dificultad | Mantener;
  readonly vencimiento: Date | undefined | Mantener;
  readonly relacionadas: readonly string[] | Mantener;
}

/** Convierte las respuestas en cambios, dejando afuera lo que se debe mantener. */
const aCambios = (r: RespuestasEdicion): CambiosTarea => ({
  ...(r.titulo !== MANTENER && { titulo: r.titulo }),
  ...(r.descripcion !== MANTENER && { descripcion: r.descripcion }),
  ...(r.estado !== MANTENER && { estado: r.estado }),
  ...(r.dificultad !== MANTENER && { dificultad: r.dificultad }),
  ...(r.vencimiento !== MANTENER && { vencimiento: r.vencimiento }),
  ...(r.relacionadas !== MANTENER && { relacionadas: r.relacionadas }),
});

/** Formulario para editar una tarea existente. */
export class EdicionTarea {
  constructor(
    private readonly consola: Consola,
    private readonly sesion: Sesion,
  ) {}

  /**
   * Pide los datos nuevos y guarda los cambios. La creación no se puede editar.
   * @param id ID de la tarea a editar.
   */
  async editar(id: string): Promise<void> {
    const tarea = this.sesion.tareas().buscarPorId(id);
    if (tarea === undefined) return;
    this.consola.escribir(
      `Estas editando la tarea ${tarea.titulo}.\n\n` +
        '- Si deseas mantener los valores de un atributo, simplemente dejalo en blanco.\n' +
        '- Si deseas dejar en blanco un atributo, escribe un espacio.\n',
    );
    const cambios = aCambios(await this.pedirRespuestas(tarea));
    if (Object.keys(cambios).length === 0) {
      this.consola.escribir('\nNo se modificó ningún dato.\n');
    } else {
      this.sesion.actualizar((lista) => lista.editar(id, cambios, this.sesion.ahora()));
      this.consola.escribir('\n¡Datos guardados!\n');
    }
    await this.consola.pausar();
  }

  private async pedirRespuestas(tarea: Tarea): Promise<RespuestasEdicion> {
    const titulo = await this.consola.preguntar(
      '1. Ingresa el Título: ',
      interpretarEdicion(interpretarTitulo, fallo('El título no puede quedar en blanco.')),
    );
    const descripcion = await this.consola.preguntar(
      '2. Ingresa la descripción: ',
      interpretarEdicion(interpretarDescripcion, exito(undefined)),
    );
    const estado = await this.consola.preguntar(
      '3. Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ',
      interpretarEdicion(interpretarEstado, exito(PENDIENTE)),
    );
    const dificultad = await this.consola.preguntar(
      '4. Dificultad ([1] / [2] / [3]): ',
      interpretarEdicion(interpretarDificultad, exito(FACIL)),
    );
    const vencimiento = await this.consola.preguntar(
      '5. Vencimiento (dd/mm/aaaa): ',
      interpretarEdicion(interpretarFecha, exito(undefined)),
    );
    const relacionadas = await this.pedirRelacionadas(tarea);
    return { titulo, descripcion, estado, dificultad, vencimiento, relacionadas };
  }

  /** Muestra las demás tareas numeradas y pide cuáles se relacionan. Sin otras tareas, no pregunta. */
  private async pedirRelacionadas(tarea: Tarea): Promise<readonly string[] | Mantener> {
    const otras = this.sesion.tareas().tareas.filter((otra) => otra.id !== tarea.id);
    if (otras.length === 0) return MANTENER;
    this.consola.escribir(`\nTareas disponibles para relacionar:\n${formatearListado(otras)}\n`);
    const aIds = (texto: string): Resultado<readonly string[]> => {
      const numeros = interpretarNumeros(texto, otras.length);
      return numeros.valido ? exito(numeros.valor.map((numero) => otras[numero - 1].id)) : numeros;
    };
    return this.consola.preguntar(
      '6. Relacionadas (números separados por coma): ',
      interpretarEdicion(aIds, exito([] as readonly string[])),
    );
  }
}
