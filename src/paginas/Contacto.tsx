import CabeceraPagina from '../componentes/CabeceraPagina';
import Mapa from '../componentes/Mapa';
import { empresa } from '../datos/empresa';
import { Idioma } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
  idioma: Idioma;
}

// Página de contacto con el mapa
function Contacto({ t, idioma }: Props) {
  return (
    <div>
      <CabeceraPagina titulo={t.tituloContacto} subtitulo={t.subContacto} />
      <section className="seccion">
        <div className="contenedor dos-columnas">
          <div className="tarjeta datos-contacto">
            <p>📍 <b>{t.direccion}:</b> {empresa.direccion}</p>
            <p>📞 <b>{t.telefono}:</b> {empresa.telefono}</p>
            <p>✉️ <b>{t.correo}:</b> {empresa.correo}</p>
            <p>🕘 <b>{t.horario}:</b> {idioma === 'es' ? empresa.horarioEs : empresa.horarioEn}</p>
          </div>
          <Mapa t={t} />
        </div>
      </section>
    </div>
  );
}

export default Contacto;
