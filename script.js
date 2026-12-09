

//botones primer modal -- juego nuevo
const btnN = document.getElementById("btnN") 
const modal = document.getElementById("modal")
const cerrar = document.getElementById("cancelar")
const enviar = document.getElementById("enviar")



const quitarJuego = document.getElementById("quitarJuego") //boton
const divQuitarJuego = document.getElementById("divQuitarJuego") //formulario
const formQuitarJuego = document.getElementById("formQuitarJuego") //formulario
const cancelarQuitarJuego = document.getElementById("cancelarQuitar")
const retirar = document.getElementById("retirar")
const selectQuitarJuego = document.getElementById("selectQuitarJuego")



//tercer modal editar

const divEditar = document.getElementById("div-selector-editar")
const selectorEditar = document.getElementById("selector-editar")








const catalogo = document.getElementById("catalogo");
const buscador = document.getElementById("buscador")
const selector = document.getElementById("genero")






// datos formulario modal anadir juego
const pModal = document.getElementById("p-modal")
const tituloModal = document.getElementById("tituloModal")
const formulario = document.getElementById("formulario");
const titulo = document.getElementById("titulo");
const generoNuevo = document.getElementById("generoForm");
const descripcion = document.getElementById("descripcion");
const anio = document.getElementById("ano");
const precio = document.getElementById("precio")
const imagen = document.getElementById("imagen")

//tercer modal
const editar = document.getElementById("editar")


let lista = []








function filtrarJuegos() {

    const texto = buscador.value.toLowerCase();
    const textoSelector = selector.value.toLowerCase();

    const filtradas = lista.filter(juego => {

        return juego.titulo.toLowerCase().includes(texto) && (textoSelector === "" 
            || textoSelector === juego.genero.toLowerCase());

    });
    mostrarJuegos(filtradas);
     
}






let alturaMaxima = 0;
console.log(catalogo);
//mostrar juegos
function mostrarJuegos(juegoss) {
    
    catalogo.innerHTML = "";

    if (juegoss.length === 0) {
        catalogo.innerHTML = "<p>No se encontraron videojuegos.</p>";
        return;
    }
    
    juegoss.forEach(juego => {

         catalogo.innerHTML += `
            <article class='tarjeta'>
                <img src='${juego.imagen}' alt='${juego.titulo}'>
                <div class='info'>
                    <p class='capsule'>${juego.genero}</p>
                    <h3 class='titulito'>${juego.titulo}</h3>
                    <div class='info2'>
                    <p class='details'>${juego.descripcion} · ${juego.anio}</p>
                    <p class='capsule'>${juego.precio}€</p>
                    </div>
                </div>
            </article>
        `;
    });
     let alturaActual = catalogo.scrollHeight;

    if (alturaActual > alturaMaxima) {
        alturaMaxima = alturaActual;
    }
    catalogo.style.minHeight = alturaMaxima + "px";   
}










// obtener juegos


async function cargarJuegos() {
    try {
        const respuesta = await fetch("/videojuegos");

        if (!respuesta.ok) {
            throw new Error("Error al cargar los videojuegos");
        }

        lista = await respuesta.json();
        console.log(lista);
        mostrarJuegos(lista);
        mostrarGeneros(lista)

    } catch (error) {
        console.log("Ha ocurrido un error:", error);
    }
}

cargarJuegos()

function mostrarGeneros(lista){

    let generos = [];
    lista.forEach(j => {
        if(!generos.includes(j.genero)){
            generos.push(j.genero);
        }}
    )

    generos.forEach(genero => {
        console.log("holaa");
        const opcion = document.createElement("option")
        opcion.value=genero
        opcion.textContent=genero
        selector.appendChild(opcion)
    });
}



// modal quitar juego
quitarJuego.addEventListener("click",()=>{
     selectQuitarJuego.innerHTML = "";
    
    lista.forEach(juego=>{
        
        const opcionQuitarJuego = document.createElement("option")
        opcionQuitarJuego.value = juego.titulo
        opcionQuitarJuego.textContent= juego.titulo
        selectQuitarJuego.appendChild(opcionQuitarJuego)
        console.log(juego)
    })
    divQuitarJuego.style.display="flex"
})



cancelarQuitarJuego.addEventListener("click",()=>{
    divQuitarJuego.style.display="none"
})

formQuitarJuego.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const borrar = selectQuitarJuego.value;

    console.log("Juego seleccionado:", borrar);
    console.log("Lista:", lista);

    const indice = lista.findIndex((juego) => juego.titulo === borrar);

    console.log("Índice encontrado:", indice);

    if (indice !== -1) {
        lista.splice(indice, 1);
    }

    divQuitarJuego.style.display = "none";
    filtrarJuegos();
});





btnN.addEventListener("click",()=>{    // click al boton btnN hace esta funcion
    modal.style.display = "flex"; //cambia en el css de none a flex
})
cerrar .addEventListener("click",() => {
    modal.style.display ="none"   //cambia en el css de flex a none
})



buscador.addEventListener("input", filtrarJuegos)
selector.addEventListener("change",filtrarJuegos)









//Tercer modal editar

editar.addEventListener("click", ()=>{

    divEditar.style.display="flex"
    
    
    
    
    lista.forEach(juego=>{
        const opcion = document.createElement("option")
        opcion.value = juego.titulo
        opcion.textContent = juego.titulo
        selectorEditar.appendChild(opcion)

    })

   
})


let juegoEditando = null

selectorEditar.addEventListener("change",()=>{


    const juego = lista.find(juego => { return juego.titulo === selectorEditar.value })

    titulo.value = juego.titulo;
    generoNuevo.value = juego.genero;
    descripcion.value = juego.descripcion;
    anio.value = juego.anio;
    precio.value = juego.precio;

    divEditar.style.display="none"
    modal.style.display = "flex"
    tituloModal.value = "Editar videojuego"
    tituloModal.textContent = "Editar videojuego"
    enviar.textContent="Editar videojuego"
    pModal.textContent="Completa los datos para editar un juego del catálogo de esta sesión."
    
    juegoEditando=juego


})


let nuevoJuego;
formulario.addEventListener("submit", (event) => {





    event.preventDefault();
    /*imagen.value devuelve la ruta falsa del archivo, no la imagen.
    imagen.files[0] obtiene el archivo seleccionado.
    URL.createObjectURL() crea una dirección para poder mostrarlo en un <img>.*/

    if (juegoEditando === null){

    nuevoJuego = {
        imagen:  URL.createObjectURL(imagen.files[0]),    
        titulo: titulo.value,
        genero: generoNuevo.value,
        descripcion: descripcion.value,
        anio: anio.value,
        precio : precio.value
    };

    lista.push(nuevoJuego);





}else {

    juegoEditando.titulo = titulo.value;
    juegoEditando.genero = generoNuevo.value;
    juegoEditando.descripcion = descripcion.value;
    juegoEditando.anio = anio.value;
    juegoEditando.precio = precio.value;

    if (imagen.files[0]) {
        juegoEditando.imagen = URL.createObjectURL(imagen.files[0]);
    }

}










    //comprueba si ese genero existe 
    //array.from convierte en un array las opciones del selector
    //el for each para q revise todos los generos
    lista.forEach(juego=>{ existe =  Array.from(selector.options).some(opcion => {
    return opcion.value.toLowerCase() === juego.genero.toLowerCase();})
   
});

if (!existe) {

    console.log(nuevoJuego.genero)
    const opcion = document.createElement("option");

    opcion.value = nuevoJuego.genero;
    opcion.textContent = nuevoJuego.genero;

    selector.appendChild(opcion);

}
mostrarJuegos(lista)
filtrarJuegos()
formulario.reset()
modal.style.display="none"
juegoEditando = null



//restaurar texto del modal
tituloModal.textContent = "Nuevo videojuego";
enviar.textContent = "Añadir juego";
pModal.textContent = "Completa los datos para añadir un juego al catálogo de esta sesión.";


});


