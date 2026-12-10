import { Dificultad, FACIL } from './Dificultad';
import { Estado, PENDIENTE } from './Estado';
import {
  validarDescripcion,
  validarFecha,
  validarFechaOpcional,
  validarId,
  validarRelacionadas,
  validarTitulo,
} from './validaciones';

/** Datos necesarios para construir una Tarea. */
export interface DatosTarea {
  readonly id: string;
  readonly titulo: string;
  readonly descripcion?: string;
  readonly estado?: Estado;
  readonly dificultad?: Dificultad;
  readonly creacion: Date;
  readonly ultimaEdicion?: Date;
  readonly vencimiento?: Date;
  /** IDs de otras tareas relacionadas con esta. */
  readonly relacionadas?: readonly string[];
}

/** Atributos que la persona usuaria puede editar. */
export type CambiosTarea = Partial<
  Pick<DatosTarea, 'titulo' | 'descripcion' | 'estado' | 'dificultad' | 'vencimiento' | 'relacionadas'>
>;

/**
 * Entidad Tarea: inmutable y siempre válida.
 * Editarla no la modifica: devuelve una Tarea nueva.
 */
export class Tarea {
  readonly id: string;
  readonly titulo: string;
  readonly descripcion?: string;
  readonly estado: Estado;
  readonly dificultad: Dificultad;
  readonly creacion: Date;
  readonly ultimaEdicion: Date;
  readonly vencimiento?: Date;
  readonly relacionadas: readonly string[];

  /**
   * @param datos Valores de la tarea. Estado y dificultad tienen valor por defecto.
   * @throws Error si algún dato no es válido.
   */
  constructor(datos: DatosTarea) {
    this.id = validarId(datos.id);
    this.titulo = validarTitulo(datos.titulo);
    this.descripcion = validarDescripcion(datos.descripcion);
    this.estado = datos.estado ?? PENDIENTE;
    this.dificultad = datos.dificultad ?? FACIL;
    this.creacion = validarFecha(datos.creacion, 'creación');
    this.ultimaEdicion = validarFecha(datos.ultimaEdicion ?? datos.creacion, 'última edición');
    this.vencimiento = validarFechaOpcional(datos.vencimiento, 'vencimiento');
    this.relacionadas = Object.freeze(validarRelacionadas(datos.relacionadas, this.id));
    Object.freeze(this);
  }

  /**
   * Devuelve una copia con los cambios aplicados; la original no se altera.
   * ID y creación no se pueden editar.
   * @param cambios Atributos a modificar (una clave con undefined borra ese atributo).
   * @param ahora Fecha de la edición.
   */
  modificar(cambios: CambiosTarea, ahora: Date): Tarea {
    return new Tarea({ ...this, ...cambios, ultimaEdicion: ahora });
  }

  /**
   * Devuelve una tarea sin el ID indicado entre sus relacionadas.
   * No cuenta como edición de la persona usuaria, así que no cambia la última edición.
   * Si no estaba relacionada, devuelve la misma tarea.
   */
  desrelacionar(id: string): Tarea {
    return this.relacionadas.includes(id)
      ? new Tarea({ ...this, relacionadas: this.relacionadas.filter((otra) => otra !== id) })
      : this;
  }
}
