
import {filtrarJuegos, mostrarJuegos, mostrarGeneros,cerrarModal,abrirModal} from "./js/funciones.js";

import { cargarJuegos,registrarJuego, deleteGames, updateGames} from "./js/crud.js";

import {eventoQuitarJuego,eventoBotonCancelar,eventoEliminarJuego} from "./js/eventosEliminar.js";

import { cerrarModalAnadir,eventoBotonEditar, eventoEditarJuego, anadir,abrirModalAnadir} from "./js/eventosAnadir.js";


const enviar = document.getElementById("enviar");
const selectorEditar = document.getElementById("selector-editar");
const divEditar = document.getElementById("div-selector-editar");
const botonQuitarJuego = document.getElementById("quitarJuego");

const catalogo = document.getElementById("catalogo");
const buscador = document.getElementById("buscador");
const selector = document.getElementById("genero");

let lista = [];


// Cargar juegos desde el servidor
lista = await cargarJuegos(catalogo, selector);



eventoQuitarJuego(botonQuitarJuego, lista);

eventoEliminarJuego(catalogo, selector, lista, deleteGames);

eventoBotonCancelar();



// Evento para cerrar el modal de añadir
cerrarModalAnadir(document.getElementById("modal"));
abrirModalAnadir(document.getElementById("modal"));

// Evento para abrir el selector de edición
eventoBotonEditar(lista);

// Evento para seleccionar el juego que queremos editar
eventoEditarJuego(lista);

// Evento para añadir o editar videojuegos
anadir(lista, buscador, selector, catalogo, registrarJuego, filtrarJuegos , updateGames);


//eventos para filtrar
buscador.addEventListener("input", () => {
    filtrarJuegos(lista, buscador, selector, catalogo);
});

selector.addEventListener("change", () => {
    filtrarJuegos(lista, buscador, selector, catalogo);
});
