import { empresa } from '../datos/empresa';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
}

// Mapa de Google Maps con la ubicación de la tienda
function Mapa({ t }: Props) {
  const ubicacion = empresa.latitud + ',' + empresa.longitud;

  return (
    <div className="mapa">
      <iframe
        title="mapa"
        src={'https://www.google.com/maps?q=' + ubicacion + '&z=17&output=embed'}
        width="100%"
        height="400"
        loading="lazy"
      ></iframe>
      <a href={'https://www.google.com/maps/search/?api=1&query=' + ubicacion} target="_blank" rel="noreferrer">
        🗺️ {t.abrirMapa}
      </a>
    </div>
  );
}

export default Mapa;
