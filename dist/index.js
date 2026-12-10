"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const AgregarTarea_1 = require("./aplicacion/AgregarTarea");
const BusquedaTareas_1 = require("./aplicacion/BusquedaTareas");
const DetallesTarea_1 = require("./aplicacion/DetallesTarea");
const EdicionTarea_1 = require("./aplicacion/EdicionTarea");
const ListadoTareas_1 = require("./aplicacion/ListadoTareas");
const menus_1 = require("./aplicacion/menus");
const PantallaEstadisticas_1 = require("./aplicacion/PantallaEstadisticas");
const Sesion_1 = require("./aplicacion/Sesion");
const FabricaTareas_1 = require("./gestion/FabricaTareas");
const RepositorioTareas_1 = require("./persistencia/RepositorioTareas");
const Consola_1 = require("./presentacion/Consola");
const ARCHIVO_TAREAS = 'tareas.json';
const describirError = (error) => error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
/** Arma todas las piezas de la aplicación y abre el menú principal. */
const iniciar = async () => {
    const consola = new Consola_1.Consola();
    try {
        const sesion = new Sesion_1.Sesion(new RepositorioTareas_1.RepositorioTareas(ARCHIVO_TAREAS));
        const edicion = new EdicionTarea_1.EdicionTarea(consola, sesion);
        const detalles = new DetallesTarea_1.DetallesTarea(consola, sesion, edicion);
        const listado = new ListadoTareas_1.ListadoTareas(consola, sesion, detalles);
        const menuPrincipal = (0, menus_1.crearMenuPrincipal)(consola, {
            verTareas: (0, menus_1.crearMenuVerTareas)(consola, listado),
            buscar: new BusquedaTareas_1.BusquedaTareas(consola, listado),
            agregar: new AgregarTarea_1.AgregarTarea(consola, sesion, new FabricaTareas_1.FabricaTareas()),
            estadisticas: new PantallaEstadisticas_1.PantallaEstadisticas(consola, sesion),
            consultas: (0, menus_1.crearMenuConsultas)(consola, sesion, listado),
        });
        await menuPrincipal.ejecutar();
        consola.escribir('¡Hasta pronto!');
    }
    catch (error) {
        consola.escribir(`\n${describirError(error)}`);
        process.exitCode = 1;
    }
    finally {
        consola.cerrar();
    }
};
void iniciar();
