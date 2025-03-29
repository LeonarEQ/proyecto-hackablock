import React, { Fragment, useState, ChangeEvent, FormEvent } from 'react';
import urlAxios from '../config/axios';
import { Link } from 'react-router-dom';
import { makeStyles } from '@mui/styles';
import { Modal } from '@mui/material';
import './RegistroUsuario.css';

function getModalStyle() {
  const top = 45;
  const left = 48;
  return {
    top: `${top}%`,
    left: `${left}%`,
    transform: `translate(-${top}%, -${left}%)`,
  };
}

const useStyles = makeStyles(() => ({
  paper: {
    position: 'absolute' as 'absolute',
    width: 450,
    height: 200,
    backgroundColor: '#fff',
    boxShadow: '0px 2px 6px rgba(0,0,0,0.2)',
    padding: '16px 32px 24px',
  },
}));

interface Usuario {
  nombre: string;
  email: string;
  password: string;
  role: string;
  tutor: number;
  avatar: string;
}

const RegistroUsuario: React.FC = () => {
  const [modalStyle] = useState(getModalStyle);
  const [open, setOpen] = useState(false);
  const classes = useStyles();

  const [error, setError] = useState<string | null>(null);
  const student = 'student';
  const avatardefault = 'avatardefault.png';
  const [mostrarPass, setMostrarPass] = useState(false);

  const [usuario, guardarUsuario] = useState<Usuario>({
    nombre: '',
    email: '',
    password: '',
    role: student,
    tutor: 0,
    avatar: avatardefault,
  });

  const MostrarPassword = () => {
    setMostrarPass(!mostrarPass);
  };

  const actualizarState = (e: ChangeEvent<HTMLInputElement>) => {
    guardarUsuario({
      ...usuario,
      [e.target.name]: e.target.value,
    });
  };

  const agregarUsuario = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      await urlAxios.post('api/users/register', usuario);
      setOpen(true);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al registrar usuario');
    }
  };

  const cerrarError = () => {
    setError(null);
  };

  return (
    <Fragment>
      {error && (
        <div id="message" className="container-alerta">
          {error}
          <i className="far fa-window-close" onClick={cerrarError}></i>
        </div>
      )}
      <Modal open={open} onClose={() => setOpen(false)}>
        <div style={modalStyle} className={classes.paper}>
          <div className="creado">
            <i className="fas fa-check-circle"></i>
            <h1>Usuario creado con éxito.</h1>
            <Link to={'/usuarios/iniciar-sesion'} className="boton-modal">
              Login
            </Link>
          </div>
        </div>
      </Modal>
      <div className="container-registro">
        <form onSubmit={agregarUsuario}>
          <div className="titulo-form-crear">
            ¡Crea una cuenta en HACKABLOCK!
          </div>

          <div className="font-user">
            <input
              id="nombre"
              type="text"
              placeholder="Nombre de Usuario"
              name="nombre"
              onChange={actualizarState}
              required
            />
            <i className="fas fa-user"></i>
          </div>

          <div className="font-user">
            <input
              type="email"
              placeholder="Email de Usuario"
              name="email"
              onChange={actualizarState}
              required
            />
            <i className="fas fa-envelope"></i>
          </div>

          <div className="font-user">
            <input
              type={mostrarPass ? 'text' : 'password'}
              placeholder="Contraseña"
              name="password"
              onChange={actualizarState}
              required
            />
            <i className="fas fa-key"></i>
            {mostrarPass ? (
              <i onClick={MostrarPassword} className="fas fa-eye"></i>
            ) : (
              <i onClick={MostrarPassword} className="fas fa-eye-slash"></i>
            )}
          </div>

          <div className="contraseña-terminos">
            <div className="checkbox-link">
              <input type="checkbox" required />
              Acepto los <strong>términos y condiciones</strong>
            </div>
            <div className="contraseña-olvidada">
              ¿Contraseña
              <br /> olvidada?
            </div>
          </div>

          <button
            type="submit"
            className="boton-crear-cuenta"
            value="Crear Cuenta"
          >
            Crear Cuenta
          </button>

          <div className="registrado-iniciarsesion">
            <div>¿Estás registrado?</div>
            <Link
              to={'/usuarios/iniciar-sesion'}
              className="link-iniciarsesion"
            >
              Iniciar sesión
            </Link>
          </div>
        </form>
      </div>
    </Fragment>
  );
};

export default RegistroUsuario;
