import { buscarDificultad, Dificultad } from '../modelo/Dificultad';
import { buscarEstado, Estado } from '../modelo/Estado';
import { validarDescripcion, validarTitulo } from '../modelo/validaciones';

/** Resultado de interpretar un texto escrito por la persona: un valor o un mensaje de error. */
export type Resultado<T> =
  | { readonly valido: true; readonly valor: T }
  | { readonly valido: false; readonly error: string };

/** Crea un resultado válido con el valor dado. */
export const exito = <T>(valor: T): Resultado<T> => ({ valido: true, valor });
/** Crea un resultado inválido con un mensaje de error. */
export const fallo = (error: string): Resultado<never> => ({ valido: false, error });

/** Ejecuta una validación que puede lanzar un Error y lo convierte en Resultado. */
export const intentar = <T>(operacion: () => T): Resultado<T> => {
  try {
    return exito(operacion());
  } catch (error) {
    return fallo(error instanceof Error ? error.message : 'Dato inválido.');
  }
};

/** Marca de "no cambiar este dato" en los formularios de edición. */
export const MANTENER = Symbol('mantener');

/** Si el texto está en blanco, usa el valor por defecto; si no, lo interpreta. */
export const conValorPorDefecto =
  <T, D>(interpretar: (texto: string) => Resultado<T>, porDefecto: D) =>
  (texto: string): Resultado<T | D> =>
    texto.trim() === '' ? exito(porDefecto) : interpretar(texto);

/**
 * Para formularios de edición: Enter solo mantiene el valor, un espacio lo deja en blanco
 * (`valorVacio`) y cualquier otro texto se interpreta.
 */
export const interpretarEdicion =
  <T, V>(interpretar: (texto: string) => Resultado<T>, valorVacio: Resultado<V>) =>
  (texto: string): Resultado<T | V | typeof MANTENER> => {
    if (texto === '') return exito(MANTENER);
    if (texto.trim() === '') return valorVacio;
    return interpretar(texto);
  };

/** Interpreta un título (obligatorio, hasta 100 caracteres). */
export const interpretarTitulo = (texto: string): Resultado<string> =>
  intentar(() => validarTitulo(texto));

/** Interpreta una descripción (hasta 500 caracteres). */
export const interpretarDescripcion = (texto: string): Resultado<string | undefined> =>
  intentar(() => validarDescripcion(texto.trim()));

/** Interpreta un texto que no puede estar en blanco. */
export const interpretarTextoNoVacio = (texto: string): Resultado<string> =>
  texto.trim() === '' ? fallo('Escribe al menos un carácter.') : exito(texto.trim());

/** Interpreta la letra de un estado (P, E, T o C). */
export const interpretarEstado = (texto: string): Resultado<Estado> => {
  const estado = buscarEstado(texto);
  return estado ? exito(estado) : fallo('Elige una opción: P, E, T o C.');
};

/** Interpreta un nivel de dificultad (1, 2 o 3). */
export const interpretarDificultad = (texto: string): Resultado<Dificultad> => {
  const limpio = texto.trim();
  const dificultad = /^[1-3]$/.test(limpio) ? buscarDificultad(Number(limpio)) : undefined;
  return dificultad ? exito(dificultad) : fallo('Elige una opción: 1, 2 o 3.');
};

const MENSAJE_FECHA = 'Usa el formato dd/mm/aaaa con una fecha real.';
const PATRON_FECHA = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;

/** Interpreta dd/mm/aaaa. La fecha queda al final de ese día, para que venza al terminar el día. */
export const interpretarFecha = (texto: string): Resultado<Date> => {
  const partes = PATRON_FECHA.exec(texto.trim());
  if (partes === null) return fallo(MENSAJE_FECHA);
  const [dia, mes, anio] = partes.slice(1).map(Number);
  const fecha = new Date(anio, mes - 1, dia, 23, 59, 59, 999);
  const existe =
    fecha.getFullYear() === anio && fecha.getMonth() === mes - 1 && fecha.getDate() === dia;
  return existe ? exito(fecha) : fallo(MENSAJE_FECHA);
};

/** Interpreta una confirmación: S (sí) o N (no). */
export const interpretarConfirmacion = (texto: string): Resultado<boolean> => {
  const respuesta = texto.trim().toUpperCase();
  if (respuesta === 'S') return exito(true);
  if (respuesta === 'N') return exito(false);
  return fallo('Responde S o N.');
};

/** Interpreta un número entero entre `minimo` y `maximo`. */
export const interpretarNumero = (texto: string, maximo: number, minimo = 1): Resultado<number> => {
  const limpio = texto.trim();
  const numero = /^\d+$/.test(limpio) ? Number(limpio) : Number.NaN;
  return numero >= minimo && numero <= maximo
    ? exito(numero)
    : fallo(`Introduce un número entre ${minimo} y ${maximo}.`);
};

/** Interpreta números entre 1 y `maximo` separados por comas. */
export const interpretarNumeros = (texto: string, maximo: number): Resultado<readonly number[]> => {
  const resultados = texto.split(',').map((parte) => interpretarNumero(parte, maximo));
  const numeros = resultados.flatMap((resultado) => (resultado.valido ? [resultado.valor] : []));
  return numeros.length === resultados.length
    ? exito(numeros)
    : fallo(`Introduce números entre 1 y ${maximo} separados por comas.`);
};
