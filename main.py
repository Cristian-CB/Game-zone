from pathlib import Path
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles ## para leer archivos estaticos (img/jpg)
from fastapi.responses import FileResponse ## para devolver archivos

app=FastAPI()

BASE_DIR = Path(__file__).resolve().parent ## obtiene la carpeta donde está main.py

app.mount("/img", StaticFiles(directory=BASE_DIR / "img"), name="img")

juegos = [
    {
        "imagen": "img/zelda.jpg",
        "titulo": "The Legend of Zelda: Ocarina of Time",
        "precio": 30,
        "anio": 2026,
        "genero": "Aventura"
    },
    {
        "imagen": "img/minecraft.jpg",
        "titulo": "Minecraft",
        "precio": 30,
        "anio": 2011,
        "genero": "Supervivencia"
    },
    {
        "imagen": "img/valorant.jpg",
        "titulo": "Valorant",
        "precio": 30,
        "anio": 2020,
        "genero": "Shooter"
    },
    {
        "imagen": "img/elden.jpg",
        "titulo": "Elden Ring",
        "precio": 30,
        "anio": 2022,
        "genero": "RPG"
    },
    {
        "imagen": "img/rdr.jpg",
        "titulo": "Red Dead Redemption 2",
        "precio": 30,
        "anio": 2018,
        "genero": "Acción"
    },
    {
        "imagen": "img/gow.jpg",
        "titulo": "God of War",
        "precio": 30,
        "anio": 2018,
        "genero": "Acción"
    }
]



@app.get("/")
def inicio():
    return FileResponse(BASE_DIR / "index.html")
@app.get("/style.css")
def devolverEstilos():
    return FileResponse(BASE_DIR / "style.css")
@app.get("/script.js")
def devolverScript():
    return FileResponse(BASE_DIR / "script.js")
@app.get("/juegos")
def devolverJuegos():
    return juegos

