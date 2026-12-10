import { filtrarPor, tituloContiene } from '../operaciones/filtros';
import { Consola } from '../presentacion/Consola';
import { interpretarTextoNoVacio } from '../presentacion/entradas';
import { Pantalla } from '../presentacion/Pantalla';
import { ListadoTareas } from './ListadoTareas';

/** Busca tareas cuyo título contenga el texto ingresado. */
export class BusquedaTareas implements Pantalla {
  constructor(
    private readonly consola: Consola,
    private readonly listado: ListadoTareas,
  ) {}

  /** Pide el texto a buscar y muestra las tareas cuyo título lo contiene. */
  async ejecutar(): Promise<void> {
    const texto = await this.consola.preguntar(
      'Introduce el título de una Tarea para buscarla:\n> ',
      interpretarTextoNoVacio,
    );
    this.consola.escribir();
    await this.listado.mostrar({
      encabezado: 'Estas son las tareas relacionadas con la búsqueda.',
      mensajeVacio: 'No hay tareas relacionadas con la búsqueda.',
      filtro: filtrarPor(tituloContiene(texto)),
    });
  }
}
