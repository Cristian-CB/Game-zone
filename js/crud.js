


import { mostrarJuegos, mostrarGeneros } from "./funciones.js";

export async function cargarJuegos(catalogo, selector) {
    try {
        const respuesta = await fetch("/videojuegos");

        if (!respuesta.ok) {
            throw new Error("Error al cargar los videojuegos.");
        }

        const lista = await respuesta.json();

        console.log(lista);

        mostrarJuegos(lista, catalogo);
        mostrarGeneros(lista, selector);

        return lista;

    } catch (error) {
        console.log("Ha ocurrido un error: ", error);
    }
}




export async function registrarJuego(juego,catalogo,selector) {
    try{

        const respuesta = await fetch("/videojuegos",{
            method:"POST",
            headers:{"Content-Type" : "application/json"},
            body:JSON.stringify(juego)
        })

        if(!respuesta.ok){
            throw new Error("error al registrar juego")
        }
        return await cargarJuegos(catalogo,selector)
    }
    catch(Error){
        console.log("Error al registrar juego" , Error.status);
        
    }
    
}










export async function updateGames(juego, titulo, catalogo, selector) {

    const respuesta = await fetch(`/videojuegos?titulo=${encodeURIComponent(titulo)}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(juego)
    });

    if (!respuesta.ok) {
        throw new Error("Error al editar juego");
    }

    return await cargarJuegos(catalogo, selector);
}


 export async function deleteGames(game, catalogo, selector) {
    try {
        const respuesta = await fetch(`/videojuegos?titulo=${game}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            throw new Error("Error al eliminar juego");
        }

        return await cargarJuegos(catalogo, selector);

    } catch (error) {
        console.log("Error al eliminar juego", error);
    }
}


