from fastapi import FastAPI
from fastapi.responses import FileResponse ## para devolver archivos
from pathlib import Path

app=FastAPI()

BASE_DIR = Path(__file__).resolve().parent ## obtiene la carpeta donde está main.py

@app.get("/")
def inicio():
    return FileResponse(BASE_DIR / "index.html")
@app.get("/style.css")
def devolverEstilos():
    return FileResponse(BASE_DIR / "style.css")