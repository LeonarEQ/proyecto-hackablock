import React, { Fragment, useState, useContext, useEffect, ChangeEvent } from 'react';
import urlAxios from '../config/axios';
import { CRMContext } from '../../context/CRMContext';
import { RouteComponentProps, withRouter } from 'react-router-dom';
import { makeStyles } from '@mui/styles';
import { Modal } from '@mui/material';

import './EditarUsuario.css';

interface Usuario {
  nombre: string;
  email: string;
  apellido: string;
  biografia: string;
  sitio_web: string;
  twitter: string;
  facebok: string;
  linkedin: string;
  youtube: string;
  avatar: string;
}

interface MatchParams {
  id: string;
}

type Props = RouteComponentProps<MatchParams>;

function getModalStyle() {
  const top = 44;
  const left = 48.5;

  return {
    top: `${top}%`,
    left: `${left}%`,
    transform: `translate(-${top}%, -${left}%)`,
  };
}

const useStyles = makeStyles((theme: any) => ({
  paper: {
    position: 'absolute',
    width: 450,
    height: 200,
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[0],
    padding: theme.spacing(2, 4, 3),
  },
}));

const EditarUsuario: React.FC<Props> = (props) => {
  const [modalStyle] = useState(getModalStyle);
  const [open, setOpen] = useState(false);
  const classes = useStyles();

  const { id } = props.match.params;
  const [auth, guardarAuth] = useContext(CRMContext)!;
  const [error, setError] = useState<string | null>(null);
  const [cambios, setCambios] = useState<boolean | null>(null);

  const [usuario, datosUsuario] = useState<Usuario>({
    nombre: '',
    email: '',
    apellido: '',
    biografia: '',
    sitio_web: '',
    twitter: '',
    facebok: '',
    linkedin: '',
    youtube: '',
    avatar: '',
  });

  useEffect(() => {
    if (auth.token !== '') {
      const consultarAPI = async () => {
        try {
          const usuarioConsulta = await urlAxios.get(`/api/users/${id}`, {
            headers: { authorization: `Bearer ${auth.token}` },
          });
          datosUsuario(usuarioConsulta.data);
        } catch (error: any) {
          if (error.response?.status === 500) {
            props.history.push('/usuarios/iniciar-sesion');
          }
        }
      };
      consultarAPI();
    }
  }, [auth.token, id, props.history]);

  const actualizarState = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    datosUsuario({
      ...usuario,
      [e.target.name]: e.target.value,
    });
  };

  const actualizarUsuario = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    urlAxios
      .put(`/api/users/update/${id}`, usuario)
      .then(() => {
        setCambios(true);
        setTimeout(() => setCambios(false), 3000);
      })
      .catch((error) => {
        setError(error.response.data.error);
      });
  };

  const eliminarUsuario = (id: string) => {
    urlAxios.delete(`/api/users/delete/${id}`).then(() => {
      guardarAuth({
        token: '',
        auth: false,
      });
      localStorage.clear();
      props.history.push('/usuarios/registro');
    });
  };

  return (
    <Fragment>
      {cambios && (
        <div id="message" className="container-alerta-editar-estudiante-ok">
          Cambios guardados correctamente
          <i className="far fa-window-close" onClick={() => setCambios(null)}></i>
        </div>
      )}
      {error && (
        <div id="message" className="container-alerta-editar-estudiante">
          {error}
          <i className="far fa-window-close" onClick={() => setError(null)}></i>
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)}>
        <div style={modalStyle} className={classes.paper}>
          <div className="cambios">
            <i className="fas fa-exclamation-triangle"></i>
            <h1>¿Estás seguro de eliminar la cuenta?</h1>
            <div className="si-no">
              <button onClick={() => setOpen(false)} className="no">
                No estoy seguro
              </button>
              <button className="si" onClick={() => eliminarUsuario(id)}>
                Si, eliminar la cuenta
              </button>
            </div>
          </div>
        </div>
      </Modal>

      <div className="container-editar">
        <div className="container-avatar">
          <img src={`/images/${usuario.avatar}`} alt="avatar" />
        </div>
        <form onSubmit={actualizarUsuario}>
          <h1 className="titulo-perfil-estudiante">Perfil estudiante</h1>
          <div className="campos-izquierdo-derecho">
            <div className="container-izquierdo">
              <div className="campo-perfil-izquierdo">
                <label>Nombre:</label>
                <input type="text" name="nombre" onChange={actualizarState} value={usuario.nombre} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Apellido:</label>
                <input type="text" name="apellido" onChange={actualizarState} value={usuario.apellido} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Email:</label>
                <input type="text" name="email" onChange={actualizarState} value={usuario.email} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Biografía:</label>
                <textarea className="biografia" name="biografia" onChange={actualizarState} value={usuario.biografia}></textarea>
              </div>
              <div>
                <input type="submit" value="Guardar Cambios" />
              </div>
            </div>

            <div className="container-derecho">
              <div className="campo-perfil-izquierdo">
                <label>Sitio web:</label>
                <input type="text" name="sitio_web" onChange={actualizarState} value={usuario.sitio_web} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Twitter:</label>
                <input type="text" name="twitter" onChange={actualizarState} value={usuario.twitter} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Facebook:</label>
                <input type="text" name="facebok" onChange={actualizarState} value={usuario.facebok} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Linkedin:</label>
                <input type="text" name="linkedin" onChange={actualizarState} value={usuario.linkedin} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Youtube:</label>
                <input type="text" name="youtube" onChange={actualizarState} value={usuario.youtube} />
              </div>
              <div>
                <button type="button" onClick={() => setOpen(true)}>
                  Eliminar Usuario
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </Fragment>
  );
};

export default withRouter(EditarUsuario);
