import { randomUUID } from 'node:crypto';
import { DatosTarea, Tarea } from '../modelo/Tarea';

/** Datos que aporta la persona usuaria; el ID y la creación los genera la fábrica. */
export type DatosNuevaTarea = Omit<DatosTarea, 'id' | 'creacion' | 'ultimaEdicion'>;

/**
 * Crea tareas nuevas. Es el único lugar que depende del azar (UUID) y del reloj,
 * y los recibe por parámetro para poder reemplazarlos en pruebas.
 */
export class FabricaTareas {
  /**
   * @param generarId Función que produce un ID único (por defecto, UUID v4).
   * @param obtenerFecha Función que devuelve la fecha actual.
   */
  constructor(
    private readonly generarId: () => string = randomUUID,
    private readonly obtenerFecha: () => Date = () => new Date(),
  ) {}

  /**
   * Crea una tarea con ID nuevo y fecha de creación actual.
   * @throws Error si algún dato no es válido.
   */
  crear(datos: DatosNuevaTarea): Tarea {
    return new Tarea({ ...datos, id: this.generarId(), creacion: this.obtenerFecha() });
  }
}
