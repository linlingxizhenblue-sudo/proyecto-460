import { useEffect, useState } from 'react';
import CabeceraPagina from '../componentes/CabeceraPagina';
import TarjetaImportado from '../componentes/TarjetaImportado';
import { Importado } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
}

// Página que muestra información sacada de una API: https://dummyjson.com
function Internacionales({ t }: Props) {
  const [celulares, setCelulares] = useState<Importado[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  // useEffect con [] se ejecuta una sola vez, cuando se abre la página
  useEffect(() => {
    fetch('https://dummyjson.com/products/category/smartphones')
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        setCelulares(datos.products);
        setCargando(false);
      })
      .catch(() => {
        setError(true);
        setCargando(false);
      });
  }, []);

  return (
    <div>
      <CabeceraPagina titulo={t.tituloInternacionales} subtitulo={t.subInternacionales} />
      <section className="seccion">
        <div className="contenedor">
          {cargando && <p className="vacio">{t.cargando}</p>}
          {error && <p className="mensaje error">{t.errorApi}</p>}

          <div className="cuadricula">
            {celulares.map((celular) => (
              <TarjetaImportado key={celular.id} celular={celular} t={t} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Internacionales;
