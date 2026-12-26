
from pathlib import Path
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles # para leer archivos estaticos (img/jpg)
from fastapi.responses import FileResponse # para devolver archivos
from pydantic import BaseModel


#import de la lista videojuegos
from datospy.datos import juegos

#importacion del modelo videojuego 
from modelospy.modelos import videojuego

app=FastAPI() # crea la aplicacion de FastAPI

BASE_DIR = Path(__file__).resolve().parent ## obtiene la carpeta donde está main.py

# permite acceder a las imagenes de la carpeta img desde el navegador
app.mount("/img", StaticFiles(directory=BASE_DIR / "img"), name="img")
app.mount("/js", StaticFiles(directory=BASE_DIR / "js"), name="js")


# array que contiene todos los videojuegos con sus datos



# ENDPOINTS

# ruta principal que devuelve el archivo HTML


@app.get("/")
def inicio():
    return FileResponse(BASE_DIR / "index.html") # devuelve el index.html

# ruta para devolver los estilos CSS
@app.get("/styles.css")
def devolverEstilos():
    return FileResponse(BASE_DIR / "styles.css") # devuelve el archivo CSS

# ruta para devolver el archivo JavaScript
@app.get("/script.js")
def devolverScript():
    return FileResponse(BASE_DIR / "script.js") # devuelve el archivo JS

# ruta para obtener la lista de videojuegos
@app.get("/videojuegos")
def devolverJuegos():
    return juegos # devuelve la lista de juegos en formato JSON


# ruta para meter videojuegos en el array
@app.post("/videojuegos")
def registrarVideojuegos(nuevoJuego:videojuego):
    juegos.append({
        "imagen": nuevoJuego.imagen,
        "titulo": nuevoJuego.titulo,
        "descripcion": nuevoJuego.descripcion,
        "precio": nuevoJuego.precio,
        "anio": nuevoJuego.anio,
        "genero": nuevoJuego.genero
    })
    return {"Lista":juegos}





@app.delete("/videojuegos")
def eliminarVideoJuego(titulo:str):
    eliminado = False
    for juego in juegos:
        if juego["titulo"] == titulo :
            juegos.remove(juego)
            eliminado = True
            return {"Lista":juegos}
    if not eliminado:
        return {"mensaje":'Juego no encontrado'}
    
            

           
        


@app.put("/videojuegos")
def modificarVideojuego (titulo:str, nuevoJuego:videojuego):
    for juego in juegos:
        if juego["titulo"] == titulo:
              juego["imagen"]= nuevoJuego.imagen
              juego ["titulo"] = nuevoJuego.titulo
              juego ["descripcion"]= nuevoJuego.descripcion
              juego ["precio"]= nuevoJuego.precio
              juego ["anio"]= nuevoJuego.anio
              juego ["genero"]= nuevoJuego.genero
              return {"mensaje": "juego modificado"}
    return {"mensaje": "erro modificando"}
        
                






    
    

