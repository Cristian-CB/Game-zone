
//cuando le das al boton quitar juego se activa este evento,cargando todos los titulos de los juegos en el selector 


import { abrirModal , cerrarModal } from "./funciones.js";

const divQuitarJuego = document.getElementById("divQuitarJuego") //modal quitar juego
const botonCancelarModalQuitarJuego = document.getElementById("cancelarQuitar") // boton cancelar de formulario quitar juego
const selectorQuitarJuego = document.getElementById("selectQuitarJuego") // selector del formulario quitar juegos


 function eventoQuitarJuego(botonQuitarJuego,lista){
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
})}






// evento que se activa al presionar boton retirar juego --> modal quitar juego
const formQuitarJuego = document.getElementById("formQuitarJuego") //formulario quitar juego

function eventoEliminarJuego (catalogo , selector , lista , deleteGames){
    formQuitarJuego.addEventListener("submit", async(evento) => {
        evento.preventDefault();
        //evitar recarga
        
        const gameToDelete = selectorQuitarJuego.value; // guarda opcion seleccionada 
        
        lista = await deleteGames(gameToDelete,catalogo,selector)
        cerrarModal(divQuitarJuego)           
        
    })}
    
     function eventoBotonCancelar(){
    // boton cancelar --> modal quitar juego
     botonCancelarModalQuitarJuego.addEventListener("click",()=>{
        
        cerrarModal(divQuitarJuego)
        // modal desaparece
    }) }
    
    export{
        eventoEliminarJuego
        ,eventoQuitarJuego,
        eventoBotonCancelar
}