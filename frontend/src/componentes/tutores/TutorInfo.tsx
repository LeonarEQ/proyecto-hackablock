import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import urlAxios from '../config/axios';
import './tutores.css';

interface Tutor {
  id?: number;
  nombre?: string;
  apellido?: string;
  categoria?: string;
  valoracion?: number;
  biografia?: string;
  clases?: number;
  pais?: string;
  profesion?: string;
  precio?: number;
  avatar?: string;
}

const TutorInfo: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [tutor, setTutor] = useState<Tutor>({});

  useEffect(() => {
    const consultarAPI = async () => {
      try {
        const { data } = await urlAxios.get(`/api/teachers/${id}`);
        setTutor(data);
      } catch (error) {
        console.error('Error fetching tutor info:', error);
      }
    };
    consultarAPI();
  }, [id]);

  return (
    <article className="contenedor-tutor-info">
      <div className="contenedor-izquierdo-tutor-info">
        <iframe
          src="https://player.vimeo.com/video/272967094?h=a94f1fe42d&autoplay=1&color=cb2844&title=0&byline=0&portrait=0"
          width="640"
          height="360"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          title="video-tutor"
          allowFullScreen
        />
        <div className="info-tutor-info">
          <div className="imagen-tutor-info">
            <img
              src={`https://backend.codigolimpio.es/${tutor.avatar}`}
              alt={`${tutor.nombre} ${tutor.apellido}`}
            />
          </div>
          <div className="datos-tutor-info">
            <span className="nombre-tutor-info">
              {tutor.nombre} {tutor.apellido}
            </span>
            <span className="profesion-tutor-info">{tutor.profesion}</span>
            <div className="valoracion-tutor">
              {Array.from({ length: tutor.valoracion || 0 }, (_, i) => (
                <i key={i} className="fa fa-star amarilla" aria-hidden="true"></i>
              ))}
            </div>
            <div className="tags-tutor">
              <div className="blocks">{tutor.categoria}</div>
              <div className="blocks">€{tutor.precio}/Hora</div>
              <div className="blocks">{tutor.pais}</div>
              <div className="blocks">{tutor.clases} Clases</div>
            </div>
          </div>
        </div>

        <div className="bio-info">
          <p><strong>Sobre Mí</strong></p>
          <span>{tutor.biografia}</span>
        </div>
        <div className="bio-info">
          <p><strong>Experiencia</strong></p>
          <span>{tutor.biografia}</span>
        </div>

        <div className="bio-agenda">
          <h1>AGENDA DISPONIBLE</h1>
          <div className="dias-info-tutor">
            {['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'].map((dia, idx) => (
              <div className="dia-individual" key={idx}>
                <span>{dia}</span>
                <span>{19 + idx}</span>
                <p>{['12:45','16:00','13:30','16:15','08:30','15:00'][idx]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="contenedor-derecho-tutor-info">
        <div className="clases-prueba">
          <h1>Clase de prueba</h1>
          <div className="clase-prueba-gratis">30min <strong>Gratis</strong></div>
          <div className="boton-reserva-gratis">Reservar</div>
        </div>

        <div className="clases-particulares">
          <h1>Particulares</h1>
          <div className="clase-prueba-gratis">1 Clase <strong>36€</strong></div>
          <div className="clase-prueba-gratis">5 Clases <strong>72€</strong></div>
          <div className="clase-prueba-gratis">10 Clases <strong>85€</strong></div>
          <div className="boton-reserva-gratis">Reservar</div>
        </div>
      </div>
    </article>
  );
};

export default TutorInfo;
