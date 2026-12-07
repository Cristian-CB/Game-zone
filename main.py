from pathlib import Path
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles ## para leer archivos estaticos (img/jpg)
from fastapi.responses import FileResponse ## para devolver archivos

app=FastAPI()

BASE_DIR = Path(__file__).resolve().parent ## obtiene la carpeta donde está main.py

app.mount("/img", StaticFiles(directory=BASE_DIR / "img"), name="img")

juegos = [
    {
        "imagen": "img/starwars.jpg",
        "titulo": "Space Quest",
        "descripcion": "Aventura de exploración espacial",
        "precio": 35,
        "anio": 2023,
        "genero": "Aventura"
    },
    {
        "imagen": "img/mariokart.jpg",
        "titulo": "Rally Legends",
        "descripcion": "Simulador de carreras",
        "precio": 45,
        "anio": 2021,
        "genero": "Carreras"
    },
    {
        "imagen": "img/hollowknight.jpg",
        "titulo": "Pixel Kingdom",
        "descripcion": "Juego de descripcions y aventura",
        "precio": 25,
        "anio": 2017,
        "genero": "descripcions"
    },
    {
        "imagen": "img/thelastofus.jpg",
        "titulo": "Mystery Island",
        "descripcion": "Juego de puzles y misterio",
        "precio": 30,
        "anio": 2022,
        "genero": "Acción"
    },
    {
        "imagen": "img/fc26.jpg",
        "titulo": "Football Stars",
        "descripcion": "Simulador de fútbol",
        "precio": 50,
        "anio": 2025,
        "genero": "Deportes"
    },
    {
        "imagen": "img/minecraft.jpg",
        "titulo": "City Builder",
        "descripcion": "Juego de construcción y estrategia",
        "precio": 40,
        "anio": 2011,
        "genero": "Supervivencia"
    },
    {
        "imagen": "img/zelda.jpg",
        "titulo": "The Legend of Zelda: Ocarina of Time",
        "descripcion": "Aventura de fantasía y exploración",
        "precio": 90,
        "anio": 2026,
        "genero": "Aventura"
    },
    {
        "imagen": "img/valorant.jpg",
        "titulo": "Valorant",
        "descripcion": "Shooter táctico multijugador por equipos",
        "precio": 67,
        "anio": 2020,
        "genero": "Shooter"
    },
    {
        "imagen": "img/elden.jpg",
        "titulo": "Elden Ring",
        "descripcion": "Juego de rol y aventura en un jkiuuuuuuopl;;i0mundo abierto de fantasía",
        "precio": 30,
        "anio": 2022,
        "genero": "RPG"
    },
    {
        "imagen": "img/rdr.jpg",
        "titulo": "Red Dead Redemption 2",
        "descripcion": "Aventura de acción ambientada en el Salvaje Oeste",
        "precio": 20,
        "anio": 2018,
        "genero": "Acción"
    }
]



@app.get("/")
def inicio():
    return FileResponse(BASE_DIR / "index.html")
@app.get("/styles.css")
def devolverEstilos():
    return FileResponse(BASE_DIR / "styles.css")
@app.get("/script.js")
def devolverScript():
    return FileResponse(BASE_DIR / "script.js")
@app.get("/videojuegos")
def devolverJuegos():
    return juegos

