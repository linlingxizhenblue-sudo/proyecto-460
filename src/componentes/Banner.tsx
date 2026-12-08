import { Link } from 'react-router-dom';
import { empresa } from '../datos/empresa';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
}

// Banner de la página principal
function Banner({ t }: Props) {
  return (
    <section className="banner">
      <div className="contenedor">
        <h1>{empresa.nombre}</h1>
        <p>{t.eslogan}</p>
        <Link to="/catalogo" className="boton boton-blanco">
          {t.verCatalogo}
        </Link>
        <Link to="/cotiza" className="boton boton-borde">
          {t.cotizaAhora}
        </Link>
      </div>
    </section>
  );
}

export default Banner;
