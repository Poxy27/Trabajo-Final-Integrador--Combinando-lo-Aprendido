import { ListaTareas } from '../gestion/ListaTareas';
import { RepositorioTareas } from '../persistencia/RepositorioTareas';

/**
 * Mantiene la lista de tareas actual mientras corre la app y la guarda en disco con cada cambio.
 * La lista en sí es inmutable: este es el único punto que cambia de valor.
 */
export class Sesion {
  private lista: ListaTareas;

  /**
   * @param repositorio Archivo donde se guardan las tareas (se leen al crear la sesión).
   * @param reloj Devuelve la fecha actual; se puede reemplazar en pruebas.
   * @throws Error si el archivo de tareas está dañado.
   */
  constructor(
    private readonly repositorio: RepositorioTareas,
    private readonly reloj: () => Date = () => new Date(),
  ) {
    this.lista = repositorio.cargar();
  }

  /** Lista de tareas actual. */
  tareas(): ListaTareas {
    return this.lista;
  }

  /** Fecha y hora actuales. */
  ahora(): Date {
    return this.reloj();
  }

  /**
   * Aplica un cambio a la lista y lo guarda en disco.
   * @param cambio Función que recibe la lista actual y devuelve la nueva.
   */
  actualizar(cambio: (lista: ListaTareas) => ListaTareas): void {
    const nueva = cambio(this.lista);
    this.repositorio.guardar(nueva);
    this.lista = nueva;
  }
}
