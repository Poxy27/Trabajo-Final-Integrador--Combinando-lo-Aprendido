import { ListaTareas } from '../gestion/ListaTareas';
import { buscarDificultad, Dificultad } from '../modelo/Dificultad';
import { buscarEstado, Estado } from '../modelo/Estado';
import { Tarea } from '../modelo/Tarea';
import { validarFecha } from '../modelo/validaciones';

/** Forma de una tarea dentro de tareas.json (solo texto, números y fechas ISO). */
export interface TareaPlana {
  id: string;
  titulo: string;
  descripcion?: string;
  estado: string;
  dificultad: number;
  creacion: string;
  ultimaEdicion: string;
  vencimiento?: string;
  relacionadas: string[];
}

/** Convierte una Tarea a su forma guardable. */
export const aPlana = (tarea: Tarea): TareaPlana => ({
  id: tarea.id,
  titulo: tarea.titulo,
  descripcion: tarea.descripcion,
  estado: tarea.estado.codigo,
  dificultad: tarea.dificultad.nivel,
  creacion: tarea.creacion.toISOString(),
  ultimaEdicion: tarea.ultimaEdicion.toISOString(),
  vencimiento: tarea.vencimiento?.toISOString(),
  relacionadas: [...tarea.relacionadas],
});

const exigirRegistro = (valor: unknown): Record<string, unknown> => {
  if (typeof valor !== 'object' || valor === null || Array.isArray(valor)) {
    throw new Error('El archivo contiene un registro de tarea inválido.');
  }
  return valor as Record<string, unknown>;
};

const leerEstado = (valor: unknown): Estado => {
  const estado = typeof valor === 'string' ? buscarEstado(valor) : undefined;
  if (!estado) throw new Error(`Estado inválido en el archivo: ${String(valor)}.`);
  return estado;
};

const leerDificultad = (valor: unknown): Dificultad => {
  const dificultad = typeof valor === 'number' ? buscarDificultad(valor) : undefined;
  if (!dificultad) throw new Error(`Dificultad inválida en el archivo: ${String(valor)}.`);
  return dificultad;
};

const leerFecha = (valor: unknown, nombre: string): Date =>
  validarFecha(typeof valor === 'string' ? new Date(valor) : valor, nombre);

const leerFechaOpcional = (valor: unknown, nombre: string): Date | undefined =>
  valor === undefined ? undefined : leerFecha(valor, nombre);

/**
 * Reconstruye una Tarea desde un registro leído del archivo, validando cada dato.
 * @throws Error si el registro es inválido.
 */
export const dePlana = (valor: unknown): Tarea => {
  const registro = exigirRegistro(valor);
  return new Tarea({
    id: registro.id as string, // Tarea valida el tipo en tiempo de ejecución
    titulo: registro.titulo as string,
    descripcion: registro.descripcion as string | undefined,
    estado: leerEstado(registro.estado),
    dificultad: leerDificultad(registro.dificultad),
    creacion: leerFecha(registro.creacion, 'creación'),
    ultimaEdicion: leerFechaOpcional(registro.ultimaEdicion, 'última edición'),
    vencimiento: leerFechaOpcional(registro.vencimiento, 'vencimiento'),
    relacionadas: registro.relacionadas as readonly string[] | undefined,
  });
};

const parsearJson = (texto: string): unknown => {
  try {
    return JSON.parse(texto);
  } catch {
    throw new Error('El archivo de tareas está dañado: no es un JSON válido.');
  }
};

/** Convierte una lista de tareas a texto JSON. */
export const serializarLista = (lista: ListaTareas): string =>
  JSON.stringify(lista.tareas.map(aPlana), null, 2);

/**
 * Convierte texto JSON en una lista de tareas. Un texto vacío da una lista vacía.
 * @throws Error si el JSON está dañado, no es una lista, o tiene tareas inválidas o con ID repetido.
 */
export const deserializarLista = (texto: string): ListaTareas => {
  if (texto.trim().length === 0) return new ListaTareas();
  const datos = parsearJson(texto);
  if (!Array.isArray(datos)) throw new Error('El archivo debe contener una lista de tareas.');
  return datos.map(dePlana).reduce((lista, tarea) => lista.agregar(tarea), new ListaTareas());
};
