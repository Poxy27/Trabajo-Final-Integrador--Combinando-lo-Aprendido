/** Cualquier pantalla o menú que se pueda mostrar y que termine cuando la persona vuelve atrás. */
export interface Pantalla {
  /** Muestra la pantalla e interactúa con la persona hasta que esta termine. */
  ejecutar(): Promise<void>;
}
