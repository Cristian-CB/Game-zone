
from pathlib import Path
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles # para leer archivos estaticos (img/jpg)
from fastapi.responses import FileResponse # para devolver archivos
from pydantic import BaseModel
import datos
print("ARCHIVO DATOS:", datos.__file__)
print("VIDEOJUEGOS INICIALES:", len(datos.juegos))

app=FastAPI() # crea la aplicacion de FastAPI

BASE_DIR = Path(__file__).resolve().parent ## obtiene la carpeta donde está main.py

# permite acceder a las imagenes de la carpeta img desde el navegador
app.mount("/img", StaticFiles(directory=BASE_DIR / "img"), name="img")

# array que contiene todos los videojuegos con sus datos
juegos = datos.juegos

#importacion de modelos
from modelos import videojuego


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
    print("sdafasdafdasdaf")
    eliminado = False
    for juego in juegos:
        if juego["titulo"] == titulo :
            juegos.remove(juego)
            eliminado = True
            return {"mensaje":'Juego eliminado',"hola":juegos}
    if not eliminado:
        return {"mensaje":'Juego no encontrado'}
    
            

           
        







    
    

