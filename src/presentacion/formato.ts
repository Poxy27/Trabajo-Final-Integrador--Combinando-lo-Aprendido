import { Tarea } from '../modelo/Tarea';
import {
  Distribucion,
  distribucionPorDificultad,
  distribucionPorEstado,
  totalTareas,
} from '../operaciones/estadisticas';

/** Texto que se muestra cuando un dato está en blanco. */
export const SIN_DATOS = 'Sin Datos';

const conDosDigitos = (numero: number): string => String(numero).padStart(2, '0');

/** Formatea una fecha como dd/mm/aaaa, o "Sin Datos" si no hay fecha. */
export const formatearFecha = (fecha: Date | undefined): string =>
  fecha === undefined
    ? SIN_DATOS
    : `${conDosDigitos(fecha.getDate())}/${conDosDigitos(fecha.getMonth() + 1)}/${fecha.getFullYear()}`;

/** Lista de opciones de menú: "  [tecla] etiqueta". */
export const formatearOpciones = (
  opciones: readonly { readonly tecla: string; readonly etiqueta: string }[],
): string => opciones.map((opcion) => `  [${opcion.tecla}] ${opcion.etiqueta}`).join('\n');

/** Lista numerada de tareas (desde 1), usando el título. */
export const formatearListado = (tareas: readonly Tarea[]): string =>
  tareas.map((tarea, indice) => `  [${indice + 1}] ${tarea.titulo}`).join('\n');

/** Todos los datos de una tarea, con "Sin Datos" donde falten. */
export const formatearDetalle = (tarea: Tarea, relacionadas: readonly Tarea[]): string => {
  const descripcion = tarea.descripcion?.trim() ? tarea.descripcion : SIN_DATOS;
  const titulosRelacionadas = relacionadas.map((relacionada) => relacionada.titulo).join(', ');
  return [
    `  ${tarea.titulo}`,
    '',
    `  ${descripcion}`,
    '',
    `  Estado:         ${tarea.estado.etiqueta}`,
    `  Dificultad:     ${tarea.dificultad.estrellas} ${tarea.dificultad.etiqueta}`,
    `  Vencimiento:    ${formatearFecha(tarea.vencimiento)}`,
    `  Creación:       ${formatearFecha(tarea.creacion)}`,
    `  Última edición: ${formatearFecha(tarea.ultimaEdicion)}`,
    `  Relacionadas:   ${titulosRelacionadas || SIN_DATOS}`,
  ].join('\n');
};

const formatearDistribucion = <T>(
  distribucion: Distribucion<T>,
  nombrar: (categoria: T) => string,
): string =>
  `  ${nombrar(distribucion.categoria).padEnd(16)} ${String(distribucion.cantidad).padStart(3)}  (${distribucion.porcentaje}%)`;

/** Estadísticas de las tareas: total, y cantidad y porcentaje por estado y por dificultad. */
export const formatearEstadisticas = (tareas: readonly Tarea[]): string =>
  [
    'Estadísticas de tus tareas.',
    '',
    `Total de tareas: ${totalTareas(tareas)}`,
    '',
    'Por estado:',
    ...distribucionPorEstado(tareas).map((d) => formatearDistribucion(d, (e) => e.etiqueta)),
    '',
    'Por dificultad:',
    ...distribucionPorDificultad(tareas).map((d) =>
      formatearDistribucion(d, (x) => `${x.estrellas} ${x.etiqueta}`),
    ),
  ].join('\n');
