import React, { useContext, useEffect, useState, Fragment } from 'react';
import { useHistory } from 'react-router-dom';
import urlAxios from '../config/axios';
import { CRMContext } from '../../context/CRMContext';
import Navegacion from './Navegacion';
import Editarperfil from './Editarperfil';

interface User {
  avatar?: string;
  [key: string]: any;
}

const Header: React.FC = () => {
  const context = useContext(CRMContext);

  if (!context) {
    throw new Error('Header must be used within a CRMProvider');
  }

  const [auth, setAuth] = context;
  const [usuario, setUsuario] = useState<User>({});
  const [isShown, setIsShown] = useState(false);
  const history = useHistory();

  const userId = localStorage.getItem('userId');

  useEffect(() => {
    if (auth.token !== '' && userId) {
      const consultarAPI = async () => {
        try {
          const usuarioConsulta = await urlAxios.get(`/api/users/${userId}`, {
            headers: { authorization: `Bearer ${auth.token}` },
          });
          setUsuario(usuarioConsulta.data);
        } catch (error) {
          console.error('Error al consultar usuario:', error);
        }
      };
      consultarAPI();
    }
  }, [auth.token, userId]);

  const cerrarSesion = () => {
    setAuth({
      token: '',
      auth: false,
    });
    localStorage.clear();
    setIsShown(false);
    history.push('/usuarios/iniciar-sesion');
  };

  return (
    <Fragment>
      <header>
        <div className="menu-logo">
          <h1 className="logo-titulo">HACKABLOCK - V3</h1>
          <Navegacion />
          <div className="botones-perfil">
            {auth.auth && (
              <ul className="avatar-vertical">
                <li>
                  <img
                    src={`/images/${usuario.avatar}`}
                    alt="avatar usuario"
                    onMouseEnter={() => setIsShown(true)}
                  />
                </li>
                {isShown && (
                  <li
                    className="menu-vertical"
                    onMouseLeave={() => setIsShown(false)}
                  >
                    <div>
                      <Editarperfil />
                    </div>
                    <div
                      className="perfil-cerrarsesion"
                      onClick={cerrarSesion}
                    >
                      Cerrar sesión
                    </div>
                  </li>
                )}
              </ul>
            )}
          </div>
        </div>
      </header>
    </Fragment>
  );
};

export default Header;
