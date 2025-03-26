import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CRMContext } from '../../context/CRMContext';

const Loginbar: React.FC = () => {
  const context = useContext(CRMContext);

if (!context) {
  throw new Error('Loginbar must be used within a CRMProvider');
}

const [auth] = context;


  return (
    <header>
      {!auth.auth ? (
        <div className="loginbar">
          <div>
            <Link
              to="/usuarios/iniciar-sesion"
              className="login-registro-link"
            >
              Login
            </Link>
          </div>
          <div className="linea-vertical"></div>
          <div>
            <Link to="/usuarios/registro" className="login-registro-link">
              Registrarse
            </Link>
          </div>
        </div>
      ) : (
        <div className="loginbar2"></div>
      )}
    </header>
  );
};

export default Loginbar;
