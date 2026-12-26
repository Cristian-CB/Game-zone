
import { updateGames } from "./crud.js";
import { abrirModal, cerrarModal } from "./funciones.js";

const formulario = document.getElementById("formulario");

const btnN = document.getElementById("btnN"); // boton nuevo juego
const cerrar = document.getElementById("cancelar"); // boton cancelar dentro del modal
const enviar = document.getElementById("enviar"); // boton anadir juego
const modal = document.getElementById("modal");

function cerrarModalAnadir(modal) {
    cerrar.addEventListener("click", () => {
        restaurarMensajes();
        juegoEditando = null;
        cerrarModal(modal);
    });
}

function abrirModalAnadir(modal) {
    btnN.addEventListener("click", () => {
        restaurarMensajes();
        juegoEditando = null;
        abrirModal(modal);
    });
}

const editar = document.getElementById("editar"); // boton para abrir modal editar
const divEditar = document.getElementById("div-selector-editar"); // modal 1 editar juego
const selectorEditar = document.getElementById("selector-editar"); // selector del modal 1 de editar

function eventoBotonEditar(lista) {

    editar.addEventListener("click", () => {

        abrirModal(divEditar); // te abre un div con un selector
        selectorEditar.textContent = "";

        // Te genera las opciones ("titulos") dinamicamente
        lista.forEach(juego => {
            const opcion = document.createElement("option");
            opcion.value = juego.titulo;
            opcion.textContent = juego.titulo;
            selectorEditar.appendChild(opcion);
        });
    });
}

let juegoEditando = null;

function eventoEditarJuego(lista) {

    // evento que se activa si se cambia la opcion del selector
    selectorEditar.addEventListener("change", () => {

        const elementos = obtenerElementos();

        const juego = lista.find(juego => {
            return juego.titulo === selectorEditar.value;
        });

        // Mostrar los datos del juego que va a editar
        elementos.titulo.value = juego.titulo;
        elementos.generoNuevo.value = juego.genero;
        elementos.descripcion.value = juego.descripcion;
        elementos.anio.value = juego.anio;
        elementos.precio.value = juego.precio;

        // Para aprovechar mi modal de crear juego y no crear otro desde cero
        cerrarModal(divEditar);
        abrirModal(modal);

        elementos.tituloModal.textContent = "Editar videojuego";
        enviar.textContent = "Editar videojuego";
        elementos.pModal.textContent = "Completa los datos para editar un juego del catálogo de esta sesión.";

        juegoEditando = juego;

        console.log(juegoEditando);
    });
}

function anadir(lista, buscador, selector, catalogo, registrarJuego, filtrarJuegos , updateGames) {

    let nuevoJuego;
    const elementos = obtenerElementos();

    formulario.addEventListener("submit", async (event) => {

        // Evito la recarga
        event.preventDefault();

        // Comprobamos los datos del formulario
        if (!verificarFormulario()) {
            console.log("Faltan datos");
            return;
        }

        /* imagen.value devuelve la ruta falsa del archivo, no la imagen.
        imagen.files[0] obtiene el archivo seleccionado.
        URL.createObjectURL() crea una dirección para poder mostrarlo en un <img>. */

        // Si mi variable es null, queremos crear un nuevo juego
        if (juegoEditando === null) {

            nuevoJuego = {
                titulo: elementos.titulo.value,
                genero: elementos.generoNuevo.value,
                descripcion: elementos.descripcion.value,
                anio: elementos.anio.value,
                precio: elementos.precio.value,
                imagen: elementos.imagen.files[0]
                ? URL.createObjectURL(elementos.imagen.files[0]): ""
            };

            lista = await registrarJuego(nuevoJuego, catalogo, selector);

        } else {

            // Editamos el juego con los datos del formulario
            const titulo = juegoEditando.titulo
             juegoEditando = {
            titulo : elementos.titulo.value,
            genero : elementos.generoNuevo.value,
            descripcion : elementos.descripcion.value,
            anio : elementos.anio.value,
            precio : elementos.precio.value,
            imagen: elementos.imagen.files[0]
            ? URL.createObjectURL(elementos.imagen.files[0]): juegoEditando.imagen }
            lista = await updateGames(juegoEditando, titulo, catalogo, selector);
        }

        // Tanto para si editas como si creas

        // Comprueba si ese genero existe
        const existe = Array.from(selector.options).some(opcion => {
            return opcion.value.toLowerCase() === elementos.generoNuevo.value.toLowerCase();
        });

        // Si no existe lo añadimos al selector
        if (!existe) {

            const opcion = document.createElement("option");

            opcion.value = elementos.generoNuevo.value;
            opcion.textContent = elementos.generoNuevo.value;

            selector.appendChild(opcion);
        }

        // Filtro y muestro
        filtrarJuegos(lista, buscador, selector, catalogo);

        juegoEditando = null;

        restaurarMensajes();
        cerrarModal(modal);
    });
}

function verificarFormulario() {

    const elementos = obtenerElementos();

    if (
        elementos.titulo.value.trim() &&
        elementos.generoNuevo.value.trim() &&
        elementos.descripcion.value.trim() &&
        elementos.anio.value.trim() &&
        elementos.precio.value.trim()
    ) {
        return true;
    }

    return false;
}

function obtenerElementos() {

    const pModal = document.getElementById("p-modal");
    const tituloModal = document.getElementById("tituloModal");
    const formulario = document.getElementById("formulario");
    const titulo = document.getElementById("titulo");
    const generoNuevo = document.getElementById("generoForm");
    const descripcion = document.getElementById("descripcion");
    const anio = document.getElementById("ano");
    const precio = document.getElementById("precio");
    const imagen = document.getElementById("imagen");

    return {
        pModal,
        tituloModal,
        formulario,
        titulo,
        generoNuevo,
        descripcion,
        anio,
        precio,
        imagen
    };
}

function restaurarMensajes() {

    const elementos = obtenerElementos();

    elementos.pModal.textContent = "Completa los datos para añadir un juego al catálogo de esta sesión.";
    elementos.tituloModal.textContent = "Nuevo videojuego";
    enviar.textContent = "Añadir juego";

    formulario.reset();
}

export {
    cerrarModalAnadir,
    eventoBotonEditar,
    eventoEditarJuego,
    anadir,
    abrirModalAnadir
};
