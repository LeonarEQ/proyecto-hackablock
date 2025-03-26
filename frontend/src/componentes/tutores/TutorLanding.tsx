// src/componentes/tutores/TutorLanding.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import './tutores.css';
import { Teacher } from '../../types';

interface TutorLandingProps {
  tutor: Teacher;
}

const TutorLanding: React.FC<TutorLandingProps> = ({ tutor }) => {
  const { id, nombre, apellido, foto, profesion } = tutor;

  return (
    <Link to={`/cursos/${id}`} className="tutor-card">
      <div className="tutor-image">
        <img
          src={`https://backend.codigolimpio.es/${foto}`}
          alt={`${nombre} ${apellido}`}
        />
      </div>

      <div className="tutor-info">
        <p>
          <strong>
            {nombre} {apellido}
          </strong>
          <br />
          {profesion}
        </p>
      </div>
    </Link>
  );
};

export default TutorLanding;
