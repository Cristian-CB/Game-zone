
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

const catalogo = document.getElementById("catalogo");
const buscador = document.getElementById("buscador")
const selector = document.getElementById("genero")







const formulario = document.getElementById("formulario");
const titulo = document.getElementById("titulo");
const generoNuevo = document.getElementById("generoForm");
const plataforma = document.getElementById("plataforma");
const anio = document.getElementById("ano");

let lista = []




function filtrarJuegos() {

    const texto = buscador.value.toLowerCase();
    const textoSelector = selector.value.toLowerCase();

    const filtradas = lista.filter(juego => {

        return juego.titulo.toLowerCase().includes(texto) && (textoSelector === "" || textoSelector === juego.genero.toLowerCase());

    });
    mostrarJuegos(filtradas);
     
}






let alturaMaxima = 0;

console.log(catalogo);
//mostrar juegos
function mostrarJuegos(juegoss) {
    
    catalogo.innerHTML = "";
    
    juegoss.forEach(juego => {

    
        



         catalogo.innerHTML += `
            <article class='tarjeta'>
                <img src='${juego.imagen}' alt='${juego.titulo}'>
                <div class='info'>
                    <p class='capsule'>${juego.genero}</p>
                    <h3 class='titulito'>${juego.titulo}</h3>
                    <div class='info2'>
                    <p class='details'>${juego.plataforma} · ${juego.anio}</p>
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

// anadir control de excepciones !!
async function cargarJuegos() {
    
    
    
    const respuesta = await fetch ("http://127.0.0.1:8001/juegos")
    lista = await respuesta.json()
    console.log(lista);
    mostrarJuegos(lista)
    
    
}

cargarJuegos()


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


formulario.addEventListener("submit", (event) => {

    event.preventDefault();

    const nuevoJuego = {
        imagen: "https://placehold.co/300x400",
        titulo: titulo.value,
        genero: generoNuevo.value,
        plataforma: plataforma.value,
        anio: anio.value,
    };

    lista.push(nuevoJuego);
    mostrarJuegos(lista)
    filtrarJuegos()
    formulario.reset();

    modal.style.display = "none";


    
   let existe = Array.from(selector.options).some(opcion => {

    return opcion.value.toLowerCase() === nuevoJuego.genero.toLowerCase();

});

if (!existe) {

    const opcion = document.createElement("option");

    opcion.value = nuevoJuego.genero;
    opcion.textContent = nuevoJuego.genero;

    selector.appendChild(opcion);

}

});


window.addEventListener("scroll", () => {
    console.log("Scroll:", window.scrollY);
});
