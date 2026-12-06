from fastapi import FastAPI
from fastapi.responses import FileResponse ## para devolver archivos
from pathlib import Path

app=FastAPI()

BASE_DIR = Path(__file__).resolve().parent ## obtiene la carpeta donde está main.py


juegos = [
    {
        "imagen": "https://placehold.co/300x400",
        "titulo": "The Legend of Zelda: Ocarina of Time",
        "plataforma": "Nintendo 64",
        "anio": 1998
    },
    {
        "imagen": "https://placehold.co/300x400",
        "titulo": "Minecraft",
        "plataforma": "PC",
        "anio": 2011
    },
    {
        "imagen": "https://placehold.co/300x400",
        "titulo": "Valorant",
        "plataforma": "PC",
        "anio": 2020
    },
    {
        "imagen": "https://placehold.co/300x400",
        "titulo": "Elden Ring",
        "plataforma": "PC, PlayStation y Xbox",
        "anio": 2022
    },
    {
        "imagen": "https://placehold.co/300x400",
        "titulo": "Red Dead Redemption 2",
        "plataforma": "PC, PlayStation y Xbox",
        "anio": 2018
    },
    {
        "imagen": "https://placehold.co/300x400",
        "titulo": "God of War",
        "plataforma": "PlayStation",
        "anio": 2018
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