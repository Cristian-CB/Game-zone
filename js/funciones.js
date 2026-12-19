







//funcion que filtra juegos por q y selector 
 function filtrarJuegos(lista,buscador,selector,catalogo) {

    const texto = buscador.value.toLowerCase();
    const textoSelector = selector.value.toLowerCase();

    const filtradas = lista.filter(juego => {

        return juego.titulo.toLowerCase().includes(texto) && 
            (textoSelector === "" || textoSelector === juego.genero.toLowerCase());
    });
    mostrarJuegos(filtradas,catalogo);
}


 function mostrarJuegos(juegoss,catalogo) {
    
    catalogo.innerHTML = "";
    // no hay juegos 
    if (juegoss.length === 0) {

        catalogo.innerHTML = "<p>No se encontraron videojuegos.</p>";
        return;
    }
    // pintar juegos de forma dinamica 
    juegoss.forEach(juego => {
        //anadir contenido a catalogo
         catalogo.innerHTML += `
            <article class='tarjeta'>
                <img src='${juego.imagen}' alt='${juego.titulo}'>
                <div class='info'>
                    <p class='capsule'>${juego.genero}</p>
                    <h3 class='titulito'>${juego.titulo}</h3>
                    <div class='info2'>
                    <p class='details'>${juego.descripcion} · ${juego.anio}</p>
                    <p class='capsule'>${juego.precio === 0 ? "Gratis" : juego.precio+"€"}</p>
                    </div>
                </div>
            </article>
        `;
    });
  
}

 function mostrarGeneros(lista,selector){


    let generos = []; //array donde se guardan generos solo !repetidos 
    lista.forEach(j => {
        if(!generos.includes(j.genero)){
            generos.push(j.genero);
        }}
    )
    //recorre la lista comprobando que ese genero no este en la lista utilizando un includes 
    // si no esta ese genero en el array lo anade 

    //pintar los generos !repetidos en el selector genero
    generos.forEach(genero => {
        const opcion = document.createElement("option")
        opcion.value=genero
        opcion.textContent=genero
        selector.appendChild(opcion)
    });
}




//funciones para eventos

function cerrarModal(modal){
//cambiar el estilo display para hacer desaparecer los modales 
modal.style.display="none"
}
function abrirModal(modal){
//cambiar el estilo display para hacer aparecer los modales
modal.style.display="flex"

}


export{
    cerrarModal, abrirModal , mostrarGeneros ,mostrarJuegos , filtrarJuegos




}