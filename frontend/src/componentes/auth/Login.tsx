import React, { useState, useContext, Fragment, ChangeEvent, FormEvent } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { makeStyles } from '@mui/styles';
import { Modal } from '@mui/material';
import jwt_decode from 'jwt-decode';

import { CRMContext, CRMContextType } from '../../context/CRMContext';
import urlAxios from '../config/axios';
import './Login.css';

interface Credenciales {
  email: string;
  password: string;
}

interface DecodedToken {
  id: string;
  role: string;
  exp?: number;
  iat?: number;
}

function getModalStyle() {
  const top = 44;
  const left = 48.5;

  return {
    top: `${top}%`,
    left: `${left}%`,
    transform: `translate(-${top}%, -${left}%)`,
  };
}

const useStyles = makeStyles(() => ({
  paper: {
    position: 'absolute',
    width: 450,
    height: 200,
    backgroundColor: '#fff',
    boxShadow: '0px 2px 6px rgba(0,0,0,0.2)',
    padding: '2rem',
  },
}));

const Login: React.FC = () => {
  const [modalStyle] = useState(getModalStyle);
  const [open, setOpen] = useState(false);
  const [mostrarPass, setMostrarPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [credenciales, setCredenciales] = useState<Credenciales>({
    email: '',
    password: '',
  });

  // ✅ Aquí estaba el error
  const [, guardarAuth] = useContext(CRMContext) as CRMContextType;

  const classes = useStyles();
  const history = useHistory();

  const handleClose = () => setOpen(false);

  const togglePassword = () => setMostrarPass((prev) => !prev);

  const leerDatos = (e: ChangeEvent<HTMLInputElement>) => {
    setCredenciales({
      ...credenciales,
      [e.target.name]: e.target.value,
    });
  };

  const iniciarSesion = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const respuesta = await urlAxios.post('api/users/login', credenciales);

      const { token } = respuesta.data;
      const decoded = jwt_decode<DecodedToken>(token);

      localStorage.setItem('token', token);
      localStorage.setItem('userId', decoded.id);
      localStorage.setItem('role', decoded.role);

      guardarAuth({
        token,
        auth: true,
      });

      setOpen(true);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al iniciar sesión');
    }
  };

  const cerrarError = () => setError(null);

  return (
    <Fragment>
      {error && (
        <div id="message" className="container-alerta-login">
          {error}
          <i className="far fa-window-close" onClick={cerrarError}></i>
        </div>
      )}

      <Modal open={open} onClose={handleClose}>
        <div style={modalStyle} className={classes.paper}>
          <div className="creado">
            <i className="fas fa-check-circle"></i>
            <h1>Login exitoso</h1>
            <Link to="/" className="boton-modal" onClick={() => history.push('/')}>
              Continuar
            </Link>
          </div>
        </div>
      </Modal>

      <div className="container-login">
        <form onSubmit={iniciarSesion}>
          <div className="titulo-form">
            ¡Inicia sesión con tu cuenta de HACKABLOCK!
          </div>

          <div className="fontuser">
            <input
              type="text"
              placeholder="Correo electrónico"
              name="email"
              value={credenciales.email}
              onChange={leerDatos}
            />
            <i className="fas fa-envelope"></i>
          </div>

          <div className="font-password">
            <input
              type={mostrarPass ? 'text' : 'password'}
              name="password"
              placeholder="Contraseña"
              value={credenciales.password}
              onChange={leerDatos}
            />
            <i className="fa fa-key"></i>
            {mostrarPass ? (
              <i onClick={togglePassword} className="fas fa-eye"></i>
            ) : (
              <i onClick={togglePassword} className="fas fa-eye-slash"></i>
            )}
          </div>

          <button className="boton-iniciar-sesion" type="submit">
            Iniciar Sesión
          </button>
        </form>
      </div>
    </Fragment>
  );
};

export default Login;
