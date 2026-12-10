/** Reglas de validación del modelo. Cada función valida una sola cosa y devuelve el valor válido. */

export const LIMITE_TITULO = 100;
export const LIMITE_DESCRIPCION = 500;

const esTexto = (valor: unknown): valor is string => typeof valor === 'string';
const esFechaValida = (valor: unknown): valor is Date =>
  valor instanceof Date && !Number.isNaN(valor.getTime());

/** @throws Error si el título no es texto, está vacío o supera 100 caracteres. */
export const validarTitulo = (titulo: unknown): string => {
  if (!esTexto(titulo) || titulo.trim().length === 0) {
    throw new Error('El título es obligatorio.');
  }
  if (titulo.trim().length > LIMITE_TITULO) {
    throw new Error(`El título no puede superar ${LIMITE_TITULO} caracteres.`);
  }
  return titulo.trim();
};

/** @throws Error si la descripción no es texto o supera 500 caracteres. Puede ser vacía. */
export const validarDescripcion = (descripcion: unknown): string | undefined => {
  if (descripcion === undefined) return undefined;
  if (!esTexto(descripcion)) throw new Error('La descripción debe ser texto.');
  if (descripcion.length > LIMITE_DESCRIPCION) {
    throw new Error(`La descripción no puede superar ${LIMITE_DESCRIPCION} caracteres.`);
  }
  return descripcion;
};

/** @throws Error si el identificador no es un texto no vacío. */
export const validarId = (id: unknown): string => {
  if (!esTexto(id) || id.trim().length === 0) throw new Error('El ID es obligatorio.');
  return id;
};

/** @throws Error si el valor no es una fecha válida. */
export const validarFecha = (fecha: unknown, nombre: string): Date => {
  if (!esFechaValida(fecha)) throw new Error(`La fecha de ${nombre} no es válida.`);
  return fecha;
};

/**
 * Valida la lista de IDs de tareas relacionadas. Sin valor equivale a lista vacía; se quitan repetidos.
 * @throws Error si no es una lista de textos o incluye el ID de la propia tarea.
 */
export const validarRelacionadas = (valor: unknown, idPropio: string): readonly string[] => {
  if (valor === undefined) return [];
  if (!Array.isArray(valor) || !valor.every(esTexto)) {
    throw new Error('Las tareas relacionadas deben ser una lista de IDs.');
  }
  if (valor.includes(idPropio)) throw new Error('Una tarea no puede estar relacionada consigo misma.');
  return [...new Set<string>(valor)];
};

/** Igual que validarFecha, pero permite que no haya fecha. */
export const validarFechaOpcional = (fecha: unknown, nombre: string): Date | undefined =>
  fecha === undefined ? undefined : validarFecha(fecha, nombre);
