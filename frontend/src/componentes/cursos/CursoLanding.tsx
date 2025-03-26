import React from 'react';
import { Link } from 'react-router-dom';
import './Cursos.css';
import { Course } from '../../types';

interface CursoLandingProps {
  curso: Course;
}

const CursoLanding: React.FC<CursoLandingProps> = ({ curso }) => {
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
    <Link to={`/cursos/${id}`} className="course-card">
      {valor === 'gratis' && (
        <div className="course-badge">
          <span>{valor}</span>
        </div>
      )}

      <div className="course-image">
        <img src={`https://backend.codigolimpio.es/${imagen}`} alt={titulo} />
      </div>

      <div className="course-avatar">
        <img src={`https://backend.codigolimpio.es/${avatar}`} alt={tutor} />
      </div>

      <div className="course-tutor">
        <p>{tutor}</p>
      </div>

      <div className="course-title">
        <h3>{titulo}</h3>
      </div>

      <div className="divider"></div>

      <div className="course-meta">
        <div className="course-level">
          <p>{nivel}</p>
        </div>
        <div className="course-rating">
          {Array.from({ length: valoracion }, (_, i) => (
            <i key={i} className="fa fa-star star" aria-hidden="true"></i>
          ))}
        </div>
      </div>

      <div className="course-footer">
        <div>
          <p>
            <i className="fas fa-users" /> {n_visitas}
          </p>
        </div>
        <div>
          <p>
            <i className="fas fa-comments" /> {comentario}
          </p>
        </div>
        {valor === 'gratis' ? (
          <div className="course-price-discount">
            <p>€{precio}</p>
          </div>
        ) : (
          <div className="course-price">
            <p>€{precio}</p>
          </div>
        )}
      </div>
    </Link>
  );
};

export default CursoLanding;
