import { Link } from 'react-router-dom';
import Banner from '../componentes/Banner';
import Beneficio from '../componentes/Beneficio';
import ListaCelulares from '../componentes/ListaCelulares';
import { celulares } from '../datos/celulares';
import { Idioma } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
  idioma: Idioma;
}

// Página principal (index)
function Inicio({ t, idioma }: Props) {
  // Mostramos solo los primeros 4 celulares como ofertas
  const ofertas = celulares.slice(0, 4);

  return (
    <div>
      <Banner t={t} />

      <section className="seccion">
        <div className="contenedor">
          <h2>{t.porQue}</h2>
          <div className="cuadricula">
            <Beneficio icono="🛡️" titulo={t.beneficio1} texto={t.beneficio1Texto} />
            <Beneficio icono="📲" titulo={t.beneficio2} texto={t.beneficio2Texto} />
            <Beneficio icono="🚚" titulo={t.beneficio3} texto={t.beneficio3Texto} />
            <Beneficio icono="♻️" titulo={t.beneficio4} texto={t.beneficio4Texto} />
          </div>
        </div>
      </section>

      <section className="seccion fondo-claro">
        <div className="contenedor">
          <h2>{t.ofertas}</h2>
          <ListaCelulares celulares={ofertas} t={t} idioma={idioma} />
          <p className="centrado">
            <Link to="/catalogo" className="boton">
              {t.verTodos}
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Inicio;
