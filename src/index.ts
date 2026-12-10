import { AgregarTarea } from './aplicacion/AgregarTarea';
import { BusquedaTareas } from './aplicacion/BusquedaTareas';
import { DetallesTarea } from './aplicacion/DetallesTarea';
import { EdicionTarea } from './aplicacion/EdicionTarea';
import { ListadoTareas } from './aplicacion/ListadoTareas';
import { crearMenuConsultas, crearMenuPrincipal, crearMenuVerTareas } from './aplicacion/menus';
import { PantallaEstadisticas } from './aplicacion/PantallaEstadisticas';
import { Sesion } from './aplicacion/Sesion';
import { FabricaTareas } from './gestion/FabricaTareas';
import { RepositorioTareas } from './persistencia/RepositorioTareas';
import { Consola } from './presentacion/Consola';

const ARCHIVO_TAREAS = 'tareas.json';

const describirError = (error: unknown): string =>
  error instanceof Error ? error.message : 'Ocurrió un error inesperado.';

/** Arma todas las piezas de la aplicación y abre el menú principal. */
const iniciar = async (): Promise<void> => {
  const consola = new Consola();
  try {
    const sesion = new Sesion(new RepositorioTareas(ARCHIVO_TAREAS));
    const edicion = new EdicionTarea(consola, sesion);
    const detalles = new DetallesTarea(consola, sesion, edicion);
    const listado = new ListadoTareas(consola, sesion, detalles);
    const menuPrincipal = crearMenuPrincipal(consola, {
      verTareas: crearMenuVerTareas(consola, listado),
      buscar: new BusquedaTareas(consola, listado),
      agregar: new AgregarTarea(consola, sesion, new FabricaTareas()),
      estadisticas: new PantallaEstadisticas(consola, sesion),
      consultas: crearMenuConsultas(consola, sesion, listado),
    });
    await menuPrincipal.ejecutar();
    consola.escribir('¡Hasta pronto!');
  } catch (error) {
    consola.escribir(`\n${describirError(error)}`);
    process.exitCode = 1;
  } finally {
    consola.cerrar();
  }
};

void iniciar();
