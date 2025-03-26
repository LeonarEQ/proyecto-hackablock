import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CRMContext } from '../../context/CRMContext';

const Navegacion: React.FC = () => {
  const userId = localStorage.getItem('userId');
  const context = useContext(CRMContext);

  if (!context) {
    throw new Error('Navegacion must be used within a CRMProvider');
  }

  const [auth] = context;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="hamburger-lines">
          <span className="line line1"></span>
          <span className="line line2"></span>
          <span className="line line3"></span>
        </div>

        <div className="menu-items">
          <Link to="/" className="link-menu">
            Inicio
          </Link>
          <Link to="/tutores" className="link-menu">
            Tutores
          </Link>
          <Link to="/cursos" className="link-menu">
            Cursos
          </Link>

          {auth.auth ? (
            <Link
              to={`/usuarios/cambio-tutor/${userId}`}
              className="link-menu"
            >
              ¿Quieres ser tutor?
            </Link>
          ) : (
            <Link to="/ser-tutor" className="link-menu">
              ¿Quieres ser tutor?
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navegacion;
