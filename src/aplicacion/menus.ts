import { ESTADOS, Estado } from '../modelo/Estado';
import { tareasPrioridadAlta, tareasVencidas } from '../operaciones/consultas';
import { filtrarPor, sinFiltro, tieneEstado } from '../operaciones/filtros';
import { Consola } from '../presentacion/Consola';
import { MenuOpciones, OpcionMenu } from '../presentacion/MenuOpciones';
import { Pantalla } from '../presentacion/Pantalla';
import { ConsultaRelacionadas } from './ConsultaRelacionadas';
import { ListadoTareas } from './ListadoTareas';
import { PantallaListado } from './PantallaListado';
import { Sesion } from './Sesion';

/** Nombre de la persona usuaria que se muestra en el saludo. */
const NOMBRE_USUARIA = 'Olivia';

const ESTADO_EN_PLURAL: Record<Estado['codigo'], string> = {
  P: 'Pendientes',
  E: 'En curso',
  T: 'Terminadas',
  C: 'Canceladas',
};

/** Menú "Ver Mis Tareas": todas, o las de un estado. */
export const crearMenuVerTareas = (consola: Consola, listado: ListadoTareas): Pantalla => {
  const todas: OpcionMenu = {
    tecla: '1',
    etiqueta: 'Todas',
    pantalla: new PantallaListado(listado, {
      encabezado: 'Estas son todas tus tareas.',
      mensajeVacio: 'No hay tareas para mostrar.',
      filtro: sinFiltro,
    }),
  };
  const porEstado = ESTADOS.map(
    (estado, indice): OpcionMenu => ({
      tecla: String(indice + 2),
      etiqueta: ESTADO_EN_PLURAL[estado.codigo],
      pantalla: new PantallaListado(listado, {
        encabezado: `Estas son tus tareas ${ESTADO_EN_PLURAL[estado.codigo].toLowerCase()}.`,
        mensajeVacio: `No hay tareas con estado ${estado.etiqueta}.`,
        filtro: filtrarPor(tieneEstado(estado)),
      }),
    }),
  );
  return new MenuOpciones(consola, {
    encabezado: '¿Qué tareas deseas ver?',
    opciones: [todas, ...porEstado],
  });
};

/** Menú "Consultas": prioridad alta, vencidas y relacionadas con una tarea. */
export const crearMenuConsultas = (
  consola: Consola,
  sesion: Sesion,
  listado: ListadoTareas,
): Pantalla =>
  new MenuOpciones(consola, {
    encabezado: '¿Qué consulta deseas hacer?',
    opciones: [
      {
        tecla: '1',
        etiqueta: 'Tareas de prioridad alta.',
        pantalla: new PantallaListado(listado, {
          encabezado: 'Estas son tus tareas de prioridad alta.',
          mensajeVacio: 'No hay tareas de prioridad alta.',
          filtro: tareasPrioridadAlta,
        }),
      },
      {
        tecla: '2',
        etiqueta: 'Tareas vencidas.',
        pantalla: new PantallaListado(listado, {
          encabezado: 'Estas son tus tareas vencidas.',
          mensajeVacio: 'No hay tareas vencidas.',
          filtro: (tareas) => tareasVencidas(sesion.ahora())(tareas),
        }),
      },
      {
        tecla: '3',
        etiqueta: 'Tareas relacionadas a una tarea.',
        pantalla: new ConsultaRelacionadas(consola, sesion, listado),
      },
    ],
  });

/** Pantallas a las que da acceso el menú principal. */
export interface PantallasPrincipales {
  readonly verTareas: Pantalla;
  readonly buscar: Pantalla;
  readonly agregar: Pantalla;
  readonly estadisticas: Pantalla;
  readonly consultas: Pantalla;
}

/** Menú principal de la aplicación. */
export const crearMenuPrincipal = (consola: Consola, pantallas: PantallasPrincipales): Pantalla =>
  new MenuOpciones(consola, {
    encabezado: `¡Hola ${NOMBRE_USUARIA}!\n\n¿Qué deseas hacer?`,
    opciones: [
      { tecla: '1', etiqueta: 'Ver Mis Tareas.', pantalla: pantallas.verTareas },
      { tecla: '2', etiqueta: 'Buscar una Tarea.', pantalla: pantallas.buscar },
      { tecla: '3', etiqueta: 'Agregar una Tarea.', pantalla: pantallas.agregar },
      { tecla: '4', etiqueta: 'Estadísticas.', pantalla: pantallas.estadisticas },
      { tecla: '5', etiqueta: 'Consultas.', pantalla: pantallas.consultas },
    ],
    etiquetaSalida: 'Salir.',
  });
