import React from 'react';
import { Link } from 'react-router-dom';

const Editarperfil: React.FC = () => {
  const userId = localStorage.getItem('userId');
  const role = localStorage.getItem('role');
  const condition = 'student';

  if (!userId) return null;

  return (
    <div>
      {role === condition ? (
        <Link to={`/usuarios/editar/${userId}`} className="perfil-cerrarsesion">
          Editar perfil
        </Link>
      ) : (
        <Link to={`/tutores/editar/${userId}`} className="perfil-cerrarsesion">
          Editar perfil
        </Link>
      )}
    </div>
  );
};

export default Editarperfil;
