


import { filtrarJuegos,mostrarJuegos,mostrarGeneros , cerrarModal , abrirModal } from "./js/funciones.js"

import { cargarJuegos,registrarJuego , deleteGames } from "./js/crud.js"







//botones primer modal -- juego nuevo
const btnN = document.getElementById("btnN") //boton nuevo juego
const modal = document.getElementById("modal") // para abrir el modal de nuevo juego

const cerrar = document.getElementById("cancelar") // boton cancelar dentro del modal
const enviar = document.getElementById("enviar")// boton anadir juego



const botonQuitarJuego = document.getElementById("quitarJuego") //boton
const divQuitarJuego = document.getElementById("divQuitarJuego") //modal quitar juego
const formQuitarJuego = document.getElementById("formQuitarJuego") //formulario quitar juego
const botonCancelarModalQuitarJuego = document.getElementById("cancelarQuitar") // boton cancelar de formulario quitar juego
const retirar = document.getElementById("retirar") // boton retirar juego de formulario quitar juego
const selectorQuitarJuego = document.getElementById("selectQuitarJuego") // selector del formulario quitar juegos



//tercer modal editar
const editar = document.getElementById("editar") // boton para abrir modal editar 1  
const divEditar = document.getElementById("div-selector-editar") // modal 1 editar juego
const selectorEditar = document.getElementById("selector-editar") // selector del modal 1 de editar



const catalogo = document.getElementById("catalogo"); // div donde va el catalogo
const buscador = document.getElementById("buscador") // barra de busqueda
const selector = document.getElementById("genero") // selector generos



// datos formulario del modal anadir juego y editar 
const pModal = document.getElementById("p-modal") // para cambiar el texto segun el modal (editar/anadir)
const tituloModal = document.getElementById("tituloModal")
const formulario = document.getElementById("formulario");
const titulo = document.getElementById("titulo");
const generoNuevo = document.getElementById("generoForm");
const descripcion = document.getElementById("descripcion");
const anio = document.getElementById("ano");
const precio = document.getElementById("precio")
const imagen = document.getElementById("imagen")

let lista = [] //array donde se guardan los juegos





console.log(catalogo);
//mostrar juegos de forma dinamica 


// obtener juegos enviando una peticion a nuestro servidor (main.py)

lista = await cargarJuegos(catalogo,selector)





//Eventos 


// modal quitar juego

//cuando le das al boton quitar juego se activa este evento,cargando todos los titulos de los juegos en el selector 
botonQuitarJuego.addEventListener("click", ()=>{
     selectorQuitarJuego.innerHTML = "";
    
     lista.forEach(juego=>{
        
        const opcionQuitarJuego = document.createElement("option")
        opcionQuitarJuego.value = juego.titulo
        opcionQuitarJuego.textContent= juego.titulo
        selectorQuitarJuego.appendChild(opcionQuitarJuego)
    })
    abrirModal(divQuitarJuego)
    // abro el modal despues de cargar el selector
})




// boton cancelar --> modal quitar juego
botonCancelarModalQuitarJuego.addEventListener("click",()=>{
    
    cerrarModal(divQuitarJuego)
    // modal desaparece
})


// evento que se activa al presionar boton retirar juego --> modal quitar juego
formQuitarJuego.addEventListener("submit", async(evento) => {
    evento.preventDefault();
    //evitar recarga

    const gameToDelete = selectorQuitarJuego.value; // guarda opcion seleccionada 

     lista = await deleteGames(gameToDelete,catalogo,selector)
    cerrarModal(divQuitarJuego)           

});

// eventos de cerrar modal anadir juegos
btnN.addEventListener("click",()=>{ 
    // click al boton anadir juego 
    abrirModal(modal) 
    return cerrar
})
cerrar .addEventListener("click",() => {
    cerrarModal(modal)    
})


// evento para filtrar cuando "escucha" un input llama a la funcion filtrar juegos
buscador.addEventListener("input", ()=> filtrarJuegos(lista, buscador, selector, catalogo))

// evento para filtrar cuando "escucha" un cambio de opcion llama a la funcion filtrar juegos
selector.addEventListener("change", () => filtrarJuegos(lista, buscador, selector, catalogo))



//Tercer modal editar

// evento que se activa cuando clickas en el boton editar 

editar.addEventListener("click", ()=>{

    abrirModal(divEditar) // te abre un div con un selector
    selectorEditar.textContent=""
    //Te genera las opciones ("titulos") dinamicamente 
    lista.forEach(juego=>{
        const opcion = document.createElement("option")
        opcion.value = juego.titulo
        opcion.textContent = juego.titulo
        selectorEditar.appendChild(opcion)
    })
})



let juegoEditando = null
//evento que se actica ,si se cambia la opcion del selector
selectorEditar.addEventListener("change",()=>{


    const juego = lista.find(juego => { return juego.titulo === selectorEditar.value })
    // devuelve el primer juego que cumpla la condicion(que el juego del titulo sea igual al valor del selector)
    titulo.value = juego.titulo;
    generoNuevo.value = juego.genero;
    descripcion.value = juego.descripcion;
    anio.value = juego.anio;
    precio.value = juego.precio;
    //mostrar los datos del juego que va editar 

    cerrarModal(divEditar)
    abrirModal(modal)

    //para aprovechar mi modal de crear juego y no crear otro desde 0 , reutilizo el html y cambio los valores del h2("titulo"),p("descripcion") y del sumbit

    tituloModal.value = "Editar videojuego" 
    tituloModal.textContent = "Editar videojuego"
    enviar.textContent="Editar videojuego"
    pModal.textContent="Completa los datos para editar un juego del catálogo de esta sesión."
    
    juegoEditando=juego
    // guardo el juego q edito en una variable global para poder llevarlo al evento de crear juego y asi reutilizar codigo

})



//funcion para verificar formulario si un dato esta vacio devuelve false 
function verificarFormulario() {
if(
    titulo.value.trim() &&
    generoNuevo.value.trim() &&
    descripcion.value.trim() &&
    anio.value.trim() &&
    precio.value.trim())
    {return true}
    {return false}
}


let nuevoJuego;
formulario.addEventListener("submit", async (event) => {
    //evito la recarga
    event.preventDefault();
    /*imagen.value devuelve la ruta falsa del archivo, no la imagen.
    imagen.files[0] obtiene el archivo seleccionado.
    URL.createObjectURL() crea una dirección para poder mostrarlo en un <img>.*/



// si mi variable es null, significa que no ha pasado por mi evento de editar, por lo tanto queremos crear un nuevo juego
if (juegoEditando === null){
//creamos un nuevo juego, le damos los valores del formulario
// aunque en el html tengamos required --> verificamos los datos del formulario

        if (verificarFormulario()) {

    nuevoJuego = {
        imagen:  URL.createObjectURL(imagen.files[0]),    
        titulo: titulo.value,
        genero: generoNuevo.value,
        descripcion: descripcion.value,
        anio: anio.value,
        precio : precio.value
        
    };

   lista = await registrarJuego(nuevoJuego,catalogo,selector);
   console.log(lista);
   
}

   else {console.log("vacio");}

// si juego editado no es null eso es que vamos a editar 
} else {


    

    if(verificarFormulario()){

        //editamos el juego con los datos del formulario
    juegoEditando.titulo = titulo.value;
    juegoEditando.genero = generoNuevo.value;
    juegoEditando.descripcion = descripcion.value;
    juegoEditando.anio = anio.value;
    juegoEditando.precio = precio.value;

    if (imagen.files[0]) {
        juegoEditando.imagen = URL.createObjectURL(imagen.files[0]);
    }
    }
    {console.log("faltan datos ");}
}

    //tanto para si editas o creas

    //comprueba si ese genero existe 
    //array.from convierte en un array las opciones del selector
    //el forEach para q revise el genero de  todos los juegos
    //el some comprueba si al menos un elemento del array cumple una condición.
    
     const existe = Array.from(selector.options).some(opcion => {
    return opcion.value.toLowerCase() === generoNuevo.value.toLowerCase();
});



// si no existe lo anadimos al selector
if (!existe) {

    console.log(nuevoJuego.genero)
    const opcion = document.createElement("option");

    opcion.value = nuevoJuego.genero;
    opcion.textContent = nuevoJuego.genero;

    selector.appendChild(opcion);
}

//filtro y muestro
filtrarJuegos(lista,buscador,selector,catalogo)
formulario.reset() //reseteo el formulario
cerrarModal(modal)
juegoEditando = null



//restaurar texto del modal
tituloModal.textContent = "Nuevo videojuego";
enviar.textContent = "Añadir juego";
pModal.textContent = "Completa los datos para añadir un juego al catálogo de esta sesión.";


});