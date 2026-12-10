/**
 * Compone funciones de izquierda a derecha: pipe(f, g, h)(x) equivale a h(g(f(x))).
 * @param funciones Funciones que reciben y devuelven el mismo tipo.
 * @returns Una función que aplica todas en orden.
 */
export const pipe =
  <T>(...funciones: ReadonlyArray<(valor: T) => T>) =>
  (valor: T): T =>
    funciones.reduce((acumulado, funcion) => funcion(acumulado), valor);
