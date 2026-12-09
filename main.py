from pathlib import Path
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles ## para leer archivos estaticos (img/jpg)
from fastapi.responses import FileResponse ## para devolver archivos

app=FastAPI()

BASE_DIR = Path(__file__).resolve().parent ## obtiene la carpeta donde está main.py

app.mount("/img", StaticFiles(directory=BASE_DIR / "img"), name="img")

juegos = [
    {
        "imagen": "img/overwatch2.jpg",
        "titulo": "Overwatch 2",
        "descripcion": "Combates por equipos con personajes únicos",
        "precio": 0,
        "anio": 2022,
        "genero": "Shooter"
    },
    {
        "imagen": "img/fortnite.jpg",
        "titulo": "Fortnite",
        "descripcion": "Combates multijugador y construcción",
        "precio": 0,
        "anio": 2017,
        "genero": "Battle Royale"
    },
    {
        "imagen": "img/mariokart.jpg",
        "titulo": "Mario Kart 8 Deluxe",
        "descripcion": "Carreras de karts con personajes de Nintendo",
        "precio": 49.99,
        "anio": 2017,
        "genero": "Carreras"
    },
    {
        "imagen": "img/hollowknight.jpg",
        "titulo": "Hollow Knight",
        "descripcion": "Exploración y combate",
        "precio": 25,
        "anio": 2017,
        "genero": "Metroidvania"
    },
    {
        "imagen": "img/thelastofus.jpg",
        "titulo": "The Last of Us Part II",
        "descripcion": "Supervivencia postapocalíptica",
        "precio": 30,
        "anio": 2020,
        "genero": "Supervivencia"
    },
    {
        "imagen": "img/fc26.jpg",
        "titulo": "EA Sports FC 26",
        "descripcion": "Simulador de fútbol",
        "precio": 50,
        "anio": 2025,
        "genero": "Deportes"
    },
    {
        "imagen": "img/minecraft.jpg",
        "titulo": "Minecraft",
        "descripcion": "Construcción y supervivencia en un mundo abierto",
        "precio": 29.99,
        "anio": 2011,
        "genero": "Sandbox"
    },
    {
        "imagen": "img/zelda.jpg",
        "titulo": "The Legend of Zelda: Ocarina of Time",
        "descripcion": "Aventura de fantasía",
        "precio": 90,
        "anio": 2026,
        "genero": "Aventura"
    },
    {
        "imagen": "img/valorant.jpg",
        "titulo": "Valorant",
        "descripcion": "Shooter táctico por equipos",
        "precio": 0,
        "anio": 2020,
        "genero": "Shooter"
    },
    {
        "imagen": "img/elden.jpg",
        "titulo": "Elden Ring",
        "descripcion": "RPG de mundo abierto",
        "precio": 40,
        "anio": 2022,
        "genero": "RPG"
    },
    {
        "imagen": "img/rdr.jpg",
        "titulo": "Red Dead Redemption 2",
        "descripcion": "Aventura de vaqueros en el Salvaje Oeste",
        "precio": 39.99,
        "anio": 2018,
        "genero": "Acción"
    },
    {
        "imagen": "img/gta5.jpg",
        "titulo": "Grand Theft Auto V",
        "descripcion": "Crimen y acción en un mundo abierto",
        "precio": 19.99,
        "anio": 2013,
        "genero": "Acción"
    },
    {
        "imagen": "img/witcher3.jpg",
        "titulo": "The Witcher 3: Wild Hunt",
        "descripcion": "Aventura de fantasía con monstruos y magia",
        "precio": 29.99,
        "anio": 2015,
        "genero": "RPG"
    },
    {
        "imagen": "img/hogwarts.jpg",
        "titulo": "Hogwarts Legacy",
        "descripcion": "Aventura mágica ambientada en el universo de Harry Potter",
        "precio": 49.99,
        "anio": 2023,
        "genero": "Aventura"
    },
    {
        "imagen": "img/stardewvalley.jpg",
        "titulo": "Stardew Valley",
        "descripcion": "Gestión de una granja y simulación de vida rural",
        "precio": 13.99,
        "anio": 2016,
        "genero": "Simulación"
    },
    {
        "imagen": "img/animalcrossing.jpg",
        "titulo": "Animal Crossing: New Horizons",
        "descripcion": "Simulación de vida en una isla personalizable",
        "precio": 59.99,
        "anio": 2020,
        "genero": "Simulación"
    },
   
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

