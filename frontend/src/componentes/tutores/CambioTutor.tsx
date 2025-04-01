import React, {
  Fragment,
  useState,
  useContext,
  useEffect,
  ChangeEvent,
  FormEvent,
} from "react";
import urlAxios from "../config/axios";
import { CRMContext, CRMContextType } from "../../context/CRMContext";
import { withRouter, RouteComponentProps, Link } from "react-router-dom";
import { makeStyles } from "@mui/styles";
import { Modal } from "@mui/material";

import sertutor2 from "../../images/sertutor2.jpg";
import "./SerTutor.css";

function getModalStyle() {
  const top = 45;
  const left = 48;
  return {
    top: `${top}%`,
    left: `${left}%`,
    transform: `translate(-${top}%, -${left}%)`,
  };
}

const useStyles = makeStyles((theme: any) => ({
  paper: {
    position: "absolute",
    width: 450,
    height: 200,
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[0],
    padding: theme.spacing(2, 4, 3),
  },
}));

interface CambioTutorProps extends RouteComponentProps<{ id: string }> {}

interface Usuario {
  nombre: string;
  email: string;
  apellido: string;
  biografia: string;
  role: string;
  tutor: number;
  [key: string]: any; // para otros campos dinámicos del form
}

const CambioTutor: React.FC<CambioTutorProps> = (props) => {
  const { id } = props.match.params;
  const [modalStyle] = useState(getModalStyle);
  const [open, setOpen] = useState(false);
  const classes = useStyles();

  const [newerror, setError] = useState<string | null>(null);
  const [auth] = useContext(CRMContext) as CRMContextType;

  const [usuario, datosUsuario] = useState<Usuario>({
    nombre: "",
    email: "",
    apellido: "",
    biografia: "",
    role: "tutor",
    tutor: 1,
  });

  useEffect(() => {
    if (auth.token !== "") {
      const consultarAPI = async () => {
        try {
          const usuarioConsulta = await urlAxios.get(`/api/users/${id}`, {
            headers: { authorization: `Bearer ${auth.token}` },
          });
          datosUsuario(usuarioConsulta.data);
        } catch (error: any) {
          if (error.response?.status === 500) {
            props.history.push("/tutores");
          }
        }
      };
      consultarAPI();
    }
  }, [auth.token, id, props.history]);

  const actualizarState = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    datosUsuario({
      ...usuario,
      [e.target.name]: e.target.value,
    });
  };

  const actualizarUsuario = (e: FormEvent) => {
    e.preventDefault();
    urlAxios
      .put(`/api/users/update/${id}`, usuario)
      .then(() => setOpen(true))
      .catch((error) =>
        setError(error.response?.data?.error || "Error al actualizar usuario")
      );

    localStorage.setItem("role", "tutor");
  };

  return (
    <Fragment>
      {newerror && (
        <div id="message" className="container-alerta">
          {newerror}
        </div>
      )}

      <Modal open={open} onClose={() => setOpen(false)}>
        <div style={modalStyle} className={classes.paper}>
          <div className="creado">
            <i className="fas fa-check-circle"></i>
            <h1>Cambio a TUTOR exitoso.</h1>
            <Link to={"/tutores"} className="boton-modal">
              Continuar
            </Link>
          </div>
        </div>
      </Modal>

      <div className="pagina-sertutor">
        <h1>CAMBIATE A TUTOR</h1>
        <p>
          Rellena el siguiente formulario con tus datos personales y
          profesionales, luego de que revisemos tu perfil nos pondremos en
          contacto contigo para que en caso de ser aprobado te pasaremos tu
          contrato que deberás leer detenidamente y luego firmar, bienvenido
          futuro tutor de HACKABLOCK.
        </p>
        <img src={sertutor2} alt="Ser Tutor" />

        <form onSubmit={actualizarUsuario}>
          {/* DATOS PERSONALES */}
          <fieldset className="datos-personales">
            <legend>DATOS PERSONALES</legend>
            <div className="datos-personales-blocks">
              <div className="form-1">
                <label htmlFor="nombre">
                  Nombre:
                  <input
                    name="nombre"
                    type="text"
                    onChange={actualizarState}
                    value={usuario.nombre}
                  />
                </label>
                <label htmlFor="email">
                  Correo electrónico:
                  <input
                    name="email"
                    type="email"
                    onChange={actualizarState}
                    value={usuario.email}
                  />
                </label>
                <label htmlFor="fecha_nacimiento">
                  Fecha de nacimiento:
                  <input
                    name="fecha_nacimiento"
                    type="date"
                    onChange={actualizarState}
                  />
                </label>
                <div className="form-2">
                  <label htmlFor="telefono">
                    Teléfono:
                    <input
                      name="telefono"
                      type="tel"
                      onChange={actualizarState}
                    />
                  </label>
                  <label htmlFor="ciudad">
                    Ciudad:
                    <input
                      name="ciudad"
                      type="text"
                      onChange={actualizarState}
                    />
                  </label>
                </div>
              </div>
              <div className="form-1">
                <label htmlFor="apellido">
                  Apellido:
                  <input
                    name="apellido"
                    type="text"
                    onChange={actualizarState}
                    value={usuario.apellido}
                  />
                </label>
                <label htmlFor="password">
                  Contraseña:
                  <input
                    name="password"
                    disabled
                    type="password"
                    onChange={actualizarState}
                  />
                </label>
                <label htmlFor="direccion">
                  Dirección:
                  <input
                    name="direccion"
                    type="text"
                    onChange={actualizarState}
                  />
                </label>

                <div className="form-2">
                  <label className="label-provincia" htmlFor="provincia">
                    Provincia:
                    <select
                      className="provincia"
                      name="provincia"
                      onChange={actualizarState}
                    >
                      <option value="">Elige Provincia</option>
                      <option value="Madrid">Madrid</option>
                      <option value="Barcelona">Barcelona</option>
                      <option value="Valencia">Valencia</option>
                      <option value="Sevilla">Sevilla</option>
                      {/* ...resto de provincias */}
                    </select>
                  </label>
                  <label htmlFor="codigo_postal">
                    Código postal:
                    <input
                      name="codigo_postal"
                      type="number"
                      onChange={actualizarState}
                    />
                  </label>
                </div>
              </div>
            </div>
          </fieldset>

          {/* FORMACION ACADEMICA */}
          <fieldset className="datos-personales">
            <legend>FORMACIÓN ACADÉMICA</legend>
            <div className="datos-personales-blocks">
              <div className="form-1">
                <label htmlFor="profesion">
                  Profesión:
                  <input name="profesion" type="text" onChange={actualizarState} />
                </label>
                <label htmlFor="titulo">
                  Título:
                  <input name="titulo" type="text" onChange={actualizarState} />
                </label>
              </div>
              <div className="form-1">
                <label htmlFor="masterado">
                  Máster:
                  <input name="masterado" type="text" onChange={actualizarState} />
                </label>
                <label htmlFor="doctorado">
                  Doctorado:
                  <input name="doctorado" type="text" onChange={actualizarState} />
                </label>
              </div>
            </div>
          </fieldset>

          {/* PERFIL TUTOR */}
          <fieldset className="perfil-tutor">
            <legend>PERFIL TUTOR</legend>
            <div className="perfil-tutor-block">
              <label htmlFor="biografia">
                Biografía:
                <textarea
                  name="biografia"
                  className="form-biografia"
                  onChange={actualizarState}
                  value={usuario.biografia}
                />
              </label>

              <div className="categorias-tutor">
                <span>Escoge una o varias categorías:</span>
                <div className="categorias-sub-tutor">
                  <div>
                    <input
                      name="categoria_blockchain"
                      type="checkbox"
                      value="1"
                      onChange={actualizarState}
                    />
                    <label htmlFor="categoria_blockchain">Blockchain</label>
                  </div>
                  <div>
                    <input
                      name="categoria_bitcoin"
                      type="checkbox"
                      value="1"
                      onChange={actualizarState}
                    />
                    <label htmlFor="categoria_bitcoin">Bitcoin</label>
                  </div>
                  <div>
                    <input
                      name="categoria_crypto"
                      type="checkbox"
                      value="1"
                      onChange={actualizarState}
                    />
                    <label htmlFor="categoria_crypto">Crypto</label>
                  </div>
                </div>
              </div>

              <div className="precio-tutor">
                <span>Selecciona tu rango de precios por hora (€):</span>
                <div className="categorias-sub-tutor">
                  <div>
                    <input
                      name="precio"
                      type="radio"
                      value="15-30"
                      onChange={actualizarState}
                    />
                    <label htmlFor="precio">15 a 30</label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      name="precio"
                      value="35-50"
                      onChange={actualizarState}
                    />
                    <label htmlFor="precio">35 a 50</label>
                  </div>
                  <div>
                    <input
                      type="radio"
                      name="precio"
                      value="55-100"
                      onChange={actualizarState}
                    />
                    <label htmlFor="precio">55 a 100</label>
                  </div>
                </div>
              </div>

              <label htmlFor="cuenta_pago" className="form-1">
                Cuenta de Pago Paypal:
                <input name="cuenta_pago" type="text" onChange={actualizarState} />
              </label>
            </div>
          </fieldset>

          {/* DOCUMENTOS */}
          <fieldset className="perfil-tutor">
            <legend>DOCUMENTOS SUSTENTATORIOS</legend>
            <div className="documentos">
              <span>
                Adjunta los documentos que sustenten la información descrita. Archivos en
                formato: (pdf, jpg, png) y con un peso máximo de 10MB.
              </span>
              <button type="button" className="boton-buscar">
                BUSCAR ARCHIVOS
              </button>
              <span>
                <input type="checkbox" /> Estoy de acuerdo con los{" "}
                <span className="negrita">términos y condiciones</span>
              </span>
              <button type="submit" className="boton-enviar">
                SER TUTOR
              </button>
            </div>
          </fieldset>
        </form>
      </div>
    </Fragment>
  );
};

export default withRouter(CambioTutor);
