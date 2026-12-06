const btnN = document.getElementById("btnN") 
const modal = document.getElementById("modal")
const cerrar = document.getElementById("cancelar")
const enviar = document.getElementById("enviar")
const catalogo = document.getElementById("catalogo");











console.log(catalogo);
//mostrar juegos
function mostrarJuegos(juegoss) {
    
    catalogo.innerHTML = "";
    
    juegoss.forEach(juegos => {
        
        const article = document.createElement("article");
        
        const imagen = document.createElement("img");
        imagen.src = juegos.imagen;
        
        const titulo = document.createElement("h3");
        titulo.textContent = juegos.titulo;
        
        const plataforma = document.createElement("p");
        plataforma.textContent =  juegos.plataforma;
        
        const anio = document.createElement("p");
        anio.textContent =   juegos.anio;
        
        article.appendChild(imagen);
        article.appendChild(titulo);
        article.appendChild(plataforma);
        article.appendChild(anio);
        
        catalogo.appendChild(article);
    });
}








// obtener juegos

// anadir control de excepciones !!
async function cargarJuegos() {
    
    
    
    const respuesta = await fetch ("http://127.0.0.1:8001/juegos")
    const juegos = await respuesta.json()
    console.log(juegos);
    mostrarJuegos(juegos)
    
    
}

cargarJuegos()



btnN.addEventListener("click",()=>{    // click al boton btnN hace esta funcion
    modal.style.display = "flex"; //cambia en el css de none a flex
})



cerrar .addEventListener("click",() => {
    modal.style.display ="none"   //cambia en el css de flex a none
})
