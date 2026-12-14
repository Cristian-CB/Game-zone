
from pydantic import BaseModel
class videojuego(BaseModel):

    imagen: str
    titulo: str
    descripcion: str
    precio: float
    anio:int
    genero: str