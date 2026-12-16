import React, { useEffect, useState, Fragment } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import { useParams } from 'react-router-dom';
import urlAxios, { mediaUrl } from '../config/axios';
import CursoFloat from './CursoFloat';

import 'react-tabs/style/react-tabs.css';
import './CursoInfo.css';

interface Curso {
  id: number;
  tutor: string;
  titulo: string;
  avatar: string;
  imagen: string;
  nivel: string;
  valoracion: number;
  valor: string;
  precio: number;
  n_visitas: number;
  categoria: string;
  comentario: number;
  duracion: number;
  fecha_creacion: string;
}

const CursoInfo: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const [curso, setCurso] = useState<Curso | null>(null);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [fecha, setFecha] = useState<string>('');

  // Obtener todos los cursos
  useEffect(() => {
    const consultarAPIS = async () => {
      try {
        const res = await urlAxios.get('/api/courses/');
        setCursos(res.data);
      } catch (error) {
        console.error('Error fetching cursos', error);
      }
    };
    consultarAPIS();
  }, []);

  // Obtener curso individual
  useEffect(() => {
    const consultarAPI = async () => {
      try {
        const res = await urlAxios.get(`/api/courses/${id}`);
        setCurso(res.data);

        if (res.data.fecha_creacion) {
          setFecha(res.data.fecha_creacion.slice(0, 10));
        }
      } catch (error) {
        console.error('Error fetching curso', error);
      }
    };
    consultarAPI();
  }, [id]);

  if (!curso) {
    return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando curso...</p>;
  }

  const {
    tutor,
    titulo,
    avatar,
    imagen,
    nivel,
    valoracion,
    valor,
    precio,
    n_visitas,
    categoria,
    comentario,
    duracion,
  } = curso;

  const cursosOrdenados = [...cursos].sort(
    (a, b) => (b.fecha_creacion > a.fecha_creacion ? 1 : -1)
  );

  return (
    <Fragment>
      <article className="container-info">
        {/* Lado izquierdo */}
        <div className="info-left">
          <div className="titulo-info">
            <h3>{titulo}</h3>
          </div>

          <div className="info-top">
            <div className="contenedor-avatar-tutor">
              <div className="avatar-info">
                <img src={mediaUrl(avatar)} alt={tutor} />
              </div>
              <div className="tutor-info">
                <span>Tutor:</span>
                <p>{tutor}</p>
              </div>
            </div>

            <div className="linea-horizontal-info"></div>

            <div className="categoria-info">
              <span>Categoría:</span>
              <p>{categoria}</p>
            </div>

            <div className="linea-horizontal-info"></div>

            <div className="valoracion-info">
              <span>Valoración:</span>
              <br />
              {Array.from({ length: valoracion }, (_, i) => (
                <i
                  key={i}
                  className="fa fa-star amarilla-info"
                  aria-hidden="true"
                ></i>
              ))}
            </div>

            <div className="linea-horizontal-info"></div>

            <div className="nivel-info">
              <span>Nivel:</span>
              <p>{nivel}</p>
            </div>

            {valor === 'gratis' && (
              <>
                <div className="linea-horizontal-info"></div>
                <div className="gratis-info">
                  <span>{valor}</span>
                </div>
                <div className="precio-curso-gratis-info">
                  <p>€{precio}</p>
                </div>
              </>
            )}

            {valor !== 'gratis' && (
              <div className="precio-curso-info">
                <p>€{precio}</p>
              </div>
            )}
          </div>

          <div className="container-imagen-info-bottom">
            <div className="imagen-borde">
              <div className="imagen-curso-info">
                <img src={mediaUrl(imagen)} alt={titulo} />
              </div>
            </div>

            <Tabs className="tabs">
              <TabList>
                <Tab>Información</Tab>
                <Tab>Contenido</Tab>
              </TabList>

              <TabPanel className="tab-informacion">
                <div className="desc-cert-salid">
                  <div>
                    <h1>Descripción del Curso</h1>
                    <p>
                      Lorem Ipsum has been the industry's standard dummy text ever
                      since the 1500s, when an unknown printer took a galley of
                      type and scrambled it to make a type specimen book.
                    </p>
                  </div>
                  <hr />
                  <div>
                    <h1>Certificación</h1>
                    <p>
                      Este curso otorga certificación oficial para tu perfil
                      profesional.
                    </p>
                  </div>
                  <hr />
                  <div>
                    <h1>Salidas Laborales</h1>
                    <ul>
                      <li>Desarrollador</li>
                      <li>Full Stack</li>
                      <li>Especialista en Blockchain</li>
                    </ul>
                  </div>
                </div>

                <div className="datos-curso">
                  <p>Creado: {fecha}</p>
                  <p>Estudiantes: {n_visitas}</p>
                  <p>Duración: {duracion} horas</p>
                  <p>Comentarios: {comentario}</p>
                  <p>Evaluaciones: 123</p>
                  <p>Certificados: 78</p>
                </div>
              </TabPanel>

              <TabPanel>
                <h1>Contenido del curso</h1>
                <ul>
                  <li>HTML y CSS</li>
                  <li>Javascript</li>
                  <li>Python</li>
                  <li>Machine Learning</li>
                  <li>React</li>
                  <li>Git y GitHub</li>
                  <li>Scrum</li>
                </ul>
              </TabPanel>
            </Tabs>
          </div>
        </div>

        {/* Lado derecho */}
        <div className="info-right-float">
          <p className="ultimos-cursos">Últimos Cursos</p>
          <ul className="contenido-cursos-float">
            {cursosOrdenados.slice(0, 4).map((curso) => (
              <CursoFloat key={curso.id} curso={curso} />
            ))}
          </ul>
        </div>
      </article>
    </Fragment>
  );
};

export default CursoInfo;
