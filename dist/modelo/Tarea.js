"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tarea = void 0;
const Dificultad_1 = require("./Dificultad");
const Estado_1 = require("./Estado");
const validaciones_1 = require("./validaciones");
/**
 * Entidad Tarea: inmutable y siempre válida.
 * Editarla no la modifica: devuelve una Tarea nueva.
 */
class Tarea {
    id;
    titulo;
    descripcion;
    estado;
    dificultad;
    creacion;
    ultimaEdicion;
    vencimiento;
    relacionadas;
    /**
     * @param datos Valores de la tarea. Estado y dificultad tienen valor por defecto.
     * @throws Error si algún dato no es válido.
     */
    constructor(datos) {
        this.id = (0, validaciones_1.validarId)(datos.id);
        this.titulo = (0, validaciones_1.validarTitulo)(datos.titulo);
        this.descripcion = (0, validaciones_1.validarDescripcion)(datos.descripcion);
        this.estado = datos.estado ?? Estado_1.PENDIENTE;
        this.dificultad = datos.dificultad ?? Dificultad_1.FACIL;
        this.creacion = (0, validaciones_1.validarFecha)(datos.creacion, 'creación');
        this.ultimaEdicion = (0, validaciones_1.validarFecha)(datos.ultimaEdicion ?? datos.creacion, 'última edición');
        this.vencimiento = (0, validaciones_1.validarFechaOpcional)(datos.vencimiento, 'vencimiento');
        this.relacionadas = Object.freeze((0, validaciones_1.validarRelacionadas)(datos.relacionadas, this.id));
        Object.freeze(this);
    }
    /**
     * Devuelve una copia con los cambios aplicados; la original no se altera.
     * ID y creación no se pueden editar.
     * @param cambios Atributos a modificar (una clave con undefined borra ese atributo).
     * @param ahora Fecha de la edición.
     */
    modificar(cambios, ahora) {
        return new Tarea({ ...this, ...cambios, ultimaEdicion: ahora });
    }
    /**
     * Devuelve una tarea sin el ID indicado entre sus relacionadas.
     * No cuenta como edición de la persona usuaria, así que no cambia la última edición.
     * Si no estaba relacionada, devuelve la misma tarea.
     */
    desrelacionar(id) {
        return this.relacionadas.includes(id)
            ? new Tarea({ ...this, relacionadas: this.relacionadas.filter((otra) => otra !== id) })
            : this;
    }
}
exports.Tarea = Tarea;
