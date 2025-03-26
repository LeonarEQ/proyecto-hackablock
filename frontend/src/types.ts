
export interface Course {
  id: number;
  tutor: string;
  titulo: string;
  avatar: string;
  imagen: string;
  nivel: string;
  valoracion: number;
  valor: string; 
  precio: number;
  n_visitas: number;
  comentario: number;
}

export interface Teacher {
  id: number;
  nombre: string;
  apellido: string;
  foto: string;
  profesion: string;
}
