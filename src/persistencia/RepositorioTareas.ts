import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { ListaTareas } from '../gestion/ListaTareas';
import { deserializarLista, serializarLista } from './conversor';

/**
 * Lee y escribe la lista de tareas en un archivo JSON.
 * Es el único lugar que toca el disco; la conversión está en conversor.ts.
 */
export class RepositorioTareas {
  /** @param ruta Archivo donde se guardan las tareas. */
  constructor(private readonly ruta: string = 'tareas.json') {}

  /**
   * Carga las tareas del archivo. Si no existe, devuelve una lista vacía.
   * @throws Error si el archivo está dañado o tiene datos inválidos.
   */
  cargar(): ListaTareas {
    return existsSync(this.ruta)
      ? deserializarLista(readFileSync(this.ruta, 'utf-8'))
      : new ListaTareas();
  }

  /** Guarda la lista completa en el archivo (reemplaza su contenido). */
  guardar(lista: ListaTareas): void {
    writeFileSync(this.ruta, serializarLista(lista), 'utf-8');
  }
}
