"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.crearMenuPrincipal = exports.crearMenuConsultas = exports.crearMenuVerTareas = void 0;
const Estado_1 = require("../modelo/Estado");
const consultas_1 = require("../operaciones/consultas");
const filtros_1 = require("../operaciones/filtros");
const MenuOpciones_1 = require("../presentacion/MenuOpciones");
const ConsultaRelacionadas_1 = require("./ConsultaRelacionadas");
const PantallaListado_1 = require("./PantallaListado");
/** Nombre de la persona usuaria que se muestra en el saludo. */
const NOMBRE_USUARIA = 'Olivia';
const ESTADO_EN_PLURAL = {
    P: 'Pendientes',
    E: 'En curso',
    T: 'Terminadas',
    C: 'Canceladas',
};
/** Menú "Ver Mis Tareas": todas, o las de un estado. */
const crearMenuVerTareas = (consola, listado) => {
    const todas = {
        tecla: '1',
        etiqueta: 'Todas',
        pantalla: new PantallaListado_1.PantallaListado(listado, {
            encabezado: 'Estas son todas tus tareas.',
            mensajeVacio: 'No hay tareas para mostrar.',
            filtro: filtros_1.sinFiltro,
        }),
    };
    const porEstado = Estado_1.ESTADOS.map((estado, indice) => ({
        tecla: String(indice + 2),
        etiqueta: ESTADO_EN_PLURAL[estado.codigo],
        pantalla: new PantallaListado_1.PantallaListado(listado, {
            encabezado: `Estas son tus tareas ${ESTADO_EN_PLURAL[estado.codigo].toLowerCase()}.`,
            mensajeVacio: `No hay tareas con estado ${estado.etiqueta}.`,
            filtro: (0, filtros_1.filtrarPor)((0, filtros_1.tieneEstado)(estado)),
        }),
    }));
    return new MenuOpciones_1.MenuOpciones(consola, {
        encabezado: '¿Qué tareas deseas ver?',
        opciones: [todas, ...porEstado],
    });
};
exports.crearMenuVerTareas = crearMenuVerTareas;
/** Menú "Consultas": prioridad alta, vencidas y relacionadas con una tarea. */
const crearMenuConsultas = (consola, sesion, listado) => new MenuOpciones_1.MenuOpciones(consola, {
    encabezado: '¿Qué consulta deseas hacer?',
    opciones: [
        {
            tecla: '1',
            etiqueta: 'Tareas de prioridad alta.',
            pantalla: new PantallaListado_1.PantallaListado(listado, {
                encabezado: 'Estas son tus tareas de prioridad alta.',
                mensajeVacio: 'No hay tareas de prioridad alta.',
                filtro: consultas_1.tareasPrioridadAlta,
            }),
        },
        {
            tecla: '2',
            etiqueta: 'Tareas vencidas.',
            pantalla: new PantallaListado_1.PantallaListado(listado, {
                encabezado: 'Estas son tus tareas vencidas.',
                mensajeVacio: 'No hay tareas vencidas.',
                filtro: (tareas) => (0, consultas_1.tareasVencidas)(sesion.ahora())(tareas),
            }),
        },
        {
            tecla: '3',
            etiqueta: 'Tareas relacionadas a una tarea.',
            pantalla: new ConsultaRelacionadas_1.ConsultaRelacionadas(consola, sesion, listado),
        },
    ],
});
exports.crearMenuConsultas = crearMenuConsultas;
/** Menú principal de la aplicación. */
const crearMenuPrincipal = (consola, pantallas) => new MenuOpciones_1.MenuOpciones(consola, {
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
exports.crearMenuPrincipal = crearMenuPrincipal;
