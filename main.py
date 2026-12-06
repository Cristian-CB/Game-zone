from fastapi import FastAPI
from fastapi.responses import FileResponse ## para devolver archivos
from pathlib import Path

app=FastAPI()

BASE_DIR = Path(__file__).resolve().parent ## obtiene la carpeta donde está main.py

juegos = [
    {
        "imagen": "",
        "titulo": "The Legend of Zelda: Ocarina of Time",
        "plataforma": "Nintendo 64",
        "anio": 1998,
        "genero": "Aventura"
    },
    {
        "imagen": "",
        "titulo": "Minecraft",
        "plataforma": "PC",
        "anio": 2011,
        "genero": "Supervivencia"
    },
    {
        "imagen": "",
        "titulo": "Valorant",
        "plataforma": "PC",
        "anio": 2020,
        "genero": "Shooter"
    },
    {
        "imagen": "",
        "titulo": "Elden Ring",
        "plataforma": "PC, PlayStation y Xbox",
        "anio": 2022,
        "genero": "RPG"
    },
    {
        "imagen": "",
        "titulo": "Red Dead Redemption 2",
        "plataforma": "PC, PlayStation y Xbox",
        "anio": 2018,
        "genero": "Acción"
    },
    {
        "imagen": "",
        "titulo": "God of War",
        "plataforma": "PlayStation",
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

