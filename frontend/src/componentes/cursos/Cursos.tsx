import React, { useEffect, useState, Fragment, useCallback } from 'react';
import urlAxios from '../config/axios';
import Curso from './Curso';
import './Cursos.css';

interface CursoType {
  id: number;
  titulo: string;
  fecha_creacion: string;
  n_visitas: number;
  valoracion: number;
  precio: number;
  [key: string]: any;
}

const Cursos: React.FC = () => {
  const [cursos, setCursos] = useState<CursoType[]>([]);
  const [ordenar, setOrdenar] = useState<{ value?: string }>({});

  const initialState = {
    nivel: '',
    valoracion: '',
    valor: '',
    categoria_blockchain: '',
    categoria_bitcoin: '',
    categoria_crypto: '',
    categoria_ethereum: '',
    categoria_hyperledger: '',
    id_tutor: '',
  };

  const [filtros, setFiltros] = useState(initialState);

  useEffect(() => {
    const consultarAPI = async () => {
      try {
        const { data } = await urlAxios.get('/api/courses/');
        setCursos(data);
      } catch (err) {
        console.error('Error al obtener cursos:', err);
      }
    };
    consultarAPI();
  }, []);

  const filtroAPI = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const params = new URLSearchParams();
      Object.entries(filtros).forEach(([key, value]) => {
        params.append(key, value);
      });

      try {
        const { data } = await urlAxios.get('/api/courses', { params });
        setCursos(data);
      } catch (err) {
        console.error('Error al filtrar cursos:', err);
      }
    },
    [filtros]
  );

  const borrarFiltros = () => {
    const inputs = document.getElementsByTagName('input');
    for (let i = 0; i < inputs.length; i++) {
      if (inputs[i].type === 'radio' || inputs[i].type === 'checkbox') {
        inputs[i].checked = false;
      }
    }
    setFiltros(initialState);
    setOrdenar({ value: '0' });
  };

  const leerDatos = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiltros({
      ...filtros,
      [e.target.name]: e.target.value,
    });
  };

  const ordenarPor = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setOrdenar({
      value: e.target.value,
    });
  };

  const list = [...cursos];
  const x = ordenar.value;

  if (Number(x) === 0) {
    list.sort((a, b) => (a.id > b.id ? 1 : -1));
  }
  if (Number(x) === 1) {
    list.sort((a, b) => (b.fecha_creacion > a.fecha_creacion ? 1 : -1));
  }
  if (Number(x) === 2) {
    list.sort((a, b) => (b.n_visitas > a.n_visitas ? 1 : -1));
  }
  if (Number(x) === 3) {
    list.sort((a, b) => (b.valoracion > a.valoracion ? 1 : -1));
  }

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Fragment>
      <main className="pagina-cursos">
        {/* Filtros laterales */}
        <div className="filtros">
          <form id="formfiltros" onSubmit={filtroAPI}>
            <p>Nivel</p>
            <div>
              <input type="radio" name="nivel" value="basico" onChange={leerDatos} />
              <span> Básico</span>
            </div>
            <div>
              <input type="radio" name="nivel" value="intermedio" onChange={leerDatos} />
              <span> Intermedio</span>
            </div>
            <div>
              <input type="radio" name="nivel" value="avanzado" onChange={leerDatos} />
              <span> Avanzado</span>
            </div>

            <p>Precio</p>
            <div>
              <input type="radio" name="valor" value="pago" onChange={leerDatos} />
              <span> Pago</span>
            </div>
            <div>
              <input type="radio" name="valor" value="gratis" onChange={leerDatos} />
              <span> Gratuito</span>
            </div>

            <p>Valoración</p>
            {[5, 4, 3, 2, 1].map((num) => (
              <div key={num}>
                <input
                  type="radio"
                  name="valoracion"
                  value={num.toString()}
                  onChange={leerDatos}
                />
                <span> </span>
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`fa ${i < num ? 'fa-star amarilla' : 'far fa-star'}`}
                  ></span>
                ))}
              </div>
            ))}

            <p>Categorías</p>
            {['blockchain', 'bitcoin', 'crypto', 'ethereum', 'hyperledger'].map((cat) => (
              <div key={cat}>
                <input
                  id={`categoria_${cat}`}
                  type="checkbox"
                  name={`categoria_${cat}`}
                  value="1"
                  onChange={leerDatos}
                />
                <span> {cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
              </div>
            ))}

            <br />
            <p>Tutores</p>
            <div>
              <input type="radio" name="id_tutor" value="" onChange={leerDatos} />
              <span> Todos</span>
            </div>
            <div>
              <input type="radio" name="id_tutor" value="1" onChange={leerDatos} />
              <span> Juan Perez</span>
            </div>
            <div>
              <input type="radio" name="id_tutor" value="7" onChange={leerDatos} />
              <span> Elizabeth Merino</span>
            </div>
            <div>
              <input type="radio" name="id_tutor" value="4" onChange={leerDatos} />
              <span> Miguel Isaías</span>
            </div>
            <div>
              <input type="radio" name="id_tutor" value="2" onChange={leerDatos} />
              <span> Cristian Anastacio</span>
            </div>
            <div>
              <input type="radio" name="id_tutor" value="6" onChange={leerDatos} />
              <span> Jhonny Lee</span>
            </div>
            <div>
              <input type="radio" name="id_tutor" value="3" onChange={leerDatos} />
              <span> Esteban Ortega</span>
            </div>
            <div>
              <input type="radio" name="id_tutor" value="5" onChange={leerDatos} />
              <span> Melissa Brown</span>
            </div>

            <br />
            <button type="submit" className="boton-aplicar-filtros">
              APLICAR FILTROS
            </button>
            <button
              type="button"
              className="boton-quitar-filtros"
              onClick={borrarFiltros}
            >
              BORRAR FILTROS
            </button>
          </form>
        </div>

        {/* Contenedor de cursos */}
        <div className="cursos-filtros-top">
          <div className="filtros-top">
            <div className="ordenar-por">
              <p>Ordenar por</p>
              <select name="value" onChange={ordenarPor}>
                <option value="0">Seleccionar</option>
                <option value="1">Más recientes</option>
                <option value="2">Más populares</option>
                <option value="3">Mejor valorados</option>
              </select>
            </div>
          </div>

          {cursos.length === 0 ? (
            <div id="message" className="container-alerta-resultados">
              <i className="fas fa-exclamation-circle"></i>
              <p>Lo sentimos, no tenemos resultados. Prueba con otros filtros.</p>
            </div>
          ) : null}

          <ul className="contenido-cursos">
            {list.map((curso) => (
              <Curso key={curso.id} curso={curso} />
            ))}
          </ul>
        </div>
      </main>
    </Fragment>
  );
};

export default Cursos;
