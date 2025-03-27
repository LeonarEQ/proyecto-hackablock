import React from 'react';
import { Link } from 'react-router-dom';
import './CursoFloat.css';

export interface CursoProps {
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

interface Props {
  curso: CursoProps;
}

const CursoFloat: React.FC<Props> = ({ curso }) => {
  const {
    tutor,
    titulo,
    avatar,
    imagen,
    nivel,
    valoracion,
    valor,
    precio,
    n_visitas,
    comentario,
    id,
  } = curso;

  return (
    <Link to={`/cursos/${id}`} className="entrada-float">
      {valor === 'gratis' && (
        <div className="gratis">
          <span>{valor}</span>
        </div>
      )}

      <div className="imagen-curso">
        <img src={`https://backend.codigolimpio.es/${imagen}`} alt={titulo} />
      </div>

      <div className="avatar-curso">
        <img src={`https://backend.codigolimpio.es/${avatar}`} alt={tutor} />
      </div>

      <div className="tutor-curso">
        <p>{tutor}</p>
      </div>

      <div className="titulo-curso">
        <h3>{titulo}</h3>
      </div>

      <div className="linea-horizontal"></div>

      <div className="nivel-valoracion">
        <div className="nivel">
          <p>{nivel}</p>
        </div>
        <div className="valoracion-curso">
          {Array.from({ length: valoracion }, (_, i) => (
            <i key={i} className="fa fa-star amarilla" aria-hidden="true"></i>
          ))}
        </div>
      </div>

      <div className="vistas-comentarios-precios">
        <div className="titulo-curso">
          <p>
            <i className="fas fa-users" /> {n_visitas}
          </p>
        </div>
        <div className="titulo-curso">
          <p>
            <i className="fas fa-comments" /> {comentario}
          </p>
        </div>
        {valor === 'gratis' ? (
          <div className="precio-curso-gratis">
            <p>€{precio}</p>
          </div>
        ) : (
          <div className="precio-curso">
            <p>€{precio}</p>
          </div>
        )}
      </div>
    </Link>
  );
};

export default CursoFloat;
