import React, { useEffect, useState, Fragment, ChangeEvent } from 'react';
import urlAxios from '../config/axios';
import Tutor from './Tutor';

interface TutorType {
  id: number;
  nombre: string;
  apellido: string;
  foto: string;
  profesion: string;
  valoracion: number;
  precio: number;
  categoria: string;
  [key: string]: any;
}

const Tutores: React.FC = () => {
  const [tutores, setTutores] = useState<TutorType[]>([]);
  const [ordenar, setOrdenar] = useState<{ value?: string }>({});

  useEffect(() => {
    const consultarAPI = async () => {
      try {
        const response = await urlAxios.get<TutorType[]>('/api/teachers');
        setTutores(response.data);
      } catch (error) {
        console.error('Error al cargar tutores:', error);
      }
    };
    consultarAPI();
  }, []);

  const ordenarPor = (e: ChangeEvent<HTMLSelectElement>) => {
    setOrdenar({
      ...ordenar,
      [e.target.name]: e.target.value,
    });
  };

  const list = [...tutores];
  const x = ordenar.value;

  if (Number(x) === 0) {
    list.sort((a, b) => (a.id > b.id ? 1 : -1));
  }
  if (Number(x) === 1) {
    list.sort((a, b) => (b.valoracion > a.valoracion ? 1 : -1));
  }
  if (Number(x) === 2) {
    list.sort((a, b) => (b.precio > a.precio ? 1 : -1));
  }
  if (Number(x) === 3) {
    list.sort((a, b) => (a.precio > b.precio ? 1 : -1));
  }
  if (Number(x) === 4) {
    list.sort((a, b) => (a.categoria > b.categoria ? 1 : -1));
  }

  window.onbeforeunload = function () {
    window.scrollTo(0, 0);
  };

  return (
    <Fragment>
      <main className="pagina-tutores">
        <div className="tutor-filtros-top">
          <div className="tutor-ordenar-por">
            <p>Ordenar por:</p>
            <select name="value" onChange={ordenarPor}>
              <option value="0">Seleccionar:</option>
              <option value="1">Valoración (+) (-)</option>
              <option value="2">Precio (+) (-)</option>
              <option value="3">Precio (-) (+)</option>
              <option value="4">Categoría (A a Z)</option>
            </select>
          </div>
        </div>
        <ul className="contenido-tutores">
          {list.map((tutor) => (
            <Tutor key={tutor.id} tutor={tutor} />
          ))}
        </ul>
      </main>
    </Fragment>
  );
};

export default Tutores;
