import React, { Fragment, useState, useContext, useEffect } from 'react';
import urlAxios from '../config/axios';
import { CRMContext, CRMContextType } from '../../context/CRMContext';
import { RouteComponentProps, withRouter } from 'react-router-dom';
import { Modal } from '@mui/material';
import { makeStyles } from '@mui/styles';
import './EditarUsuario.css';

interface MatchParams {
  id: string;
}

interface Tutor {
  nombre: string;
  email: string;
  apellido: string;
  biografia: string;
  sitio_web: string;
  twitter: string;
  facebok: string;
  linkedin: string;
  youtube: string;
  avatar?: string;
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
    boxShadow: '0px 2px 6px rgba(0,0,0,0.1)',
    padding: '16px',
  },
}));

const EditarTutor: React.FC<RouteComponentProps<MatchParams>> = (props) => {
  const [modalStyle] = useState(getModalStyle);
  const [open, setOpen] = useState(false);
  const classes = useStyles();

  const { id } = props.match.params;
  const context = useContext(CRMContext);
  if (!context) throw new Error('CRMContext debe estar dentro de CRMProvider');
  const [auth, guardarAuth] = context;

  const [error, setError] = useState<string | null>(null);
  const [cambios, setCambios] = useState<boolean | null>(null);

  const [tutor, setTutor] = useState<Tutor>({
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
          const tutorConsulta = await urlAxios.get(`/api/users/${id}`, {
            headers: { authorization: `Bearer ${auth.token}` },
          });
          setTutor(tutorConsulta.data);
        } catch (error: any) {
          if (error.response?.status === 500) {
            props.history.push('/usuarios/iniciar-sesion');
          }
        }
      };
      consultarAPI();
    }
  }, [auth.token, id, props.history]);

  const actualizarState = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTutor({
      ...tutor,
      [e.target.name]: e.target.value,
    });
  };

  const actualizarTutor = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      await urlAxios.put(`/api/users/update/${id}`, tutor);
      setCambios(true);
      setTimeout(() => setCambios(false), 3000);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Error al actualizar tutor');
    }
  };

  const eliminarTutor = async (id: string) => {
    await urlAxios.delete(`/api/users/delete/${id}`);
    guardarAuth({ token: '', auth: false });
    localStorage.clear();
    props.history.push('/usuarios/registro');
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
              <button className="si" onClick={() => eliminarTutor(id)}>
                Si, eliminar la cuenta
              </button>
            </div>
          </div>
        </div>
      </Modal>

      <div className="container-editar">
        <div className="container-avatar">
          <img src={`/images/${tutor.avatar}`} alt="" />
        </div>
        <form onSubmit={actualizarTutor}>
          <h1 className="titulo-perfil-estudiante">Perfil Tutor</h1>
          <div className="campos-izquierdo-derecho">
            <div className="container-izquierdo">
              <div className="campo-perfil-izquierdo">
                <label>Nombre:</label>
                <input type="text" name="nombre" value={tutor.nombre} onChange={actualizarState} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Apellido:</label>
                <input type="text" name="apellido" value={tutor.apellido} onChange={actualizarState} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Email:</label>
                <input type="text" name="email" value={tutor.email} onChange={actualizarState} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Biografía:</label>
                <textarea
                  className="biografia"
                  name="biografia"
                  value={tutor.biografia}
                  onChange={actualizarState}
                ></textarea>
              </div>
              <div>
                <input type="submit" value="Guardar Cambios" />
              </div>
            </div>

            <div className="container-derecho">
              <div className="campo-perfil-izquierdo">
                <label>Sitio web:</label>
                <input type="text" name="sitio_web" value={tutor.sitio_web} onChange={actualizarState} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Twitter:</label>
                <input type="text" name="twitter" value={tutor.twitter} onChange={actualizarState} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Facebook:</label>
                <input type="text" name="facebok" value={tutor.facebok} onChange={actualizarState} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>LinkedIn:</label>
                <input type="text" name="linkedin" value={tutor.linkedin} onChange={actualizarState} />
              </div>
              <div className="campo-perfil-izquierdo">
                <label>Youtube:</label>
                <input type="text" name="youtube" value={tutor.youtube} onChange={actualizarState} />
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

export default withRouter(EditarTutor);
