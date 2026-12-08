import { useState } from 'react';
import CabeceraPagina from '../componentes/CabeceraPagina';
import ListaCelulares from '../componentes/ListaCelulares';
import { celulares } from '../datos/celulares';
import { Idioma } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
  idioma: Idioma;
}

// Catálogo con buscador y filtro por gama
function Catalogo({ t, idioma }: Props) {
  const [busqueda, setBusqueda] = useState('');
  const [gama, setGama] = useState('todas');

  // FFiltramos la lista de celulares
  const filtrados = celulares.filter((c) => {
    const texto = (c.marca + ' ' + c.nombre).toLowerCase();
    const coincideNombre = texto.includes(busqueda.toLowerCase());
    const coincideGama = gama === 'todas' || c.gama === gama;
    return coincideNombre && coincideGama;
  });

  return (
    <div>
      <CabeceraPagina titulo={t.tituloCatalogo} subtitulo={t.subCatalogo} />
      <section className="seccion">
        <div className="contenedor">
          <div className="filtros">
            <input
              type="text"
              placeholder={t.buscar}
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
            <select value={gama} onChange={(e) => setGama(e.target.value)}>
              <option value="todas">{t.todas}</option>
              <option value="alta">{t.alta}</option>
              <option value="media">{t.media}</option>
              <option value="economica">{t.economica}</option>
            </select>
          </div>
          <p>
            {filtrados.length} {t.encontrados}
          </p>
          <ListaCelulares celulares={filtrados} t={t} idioma={idioma} />
        </div>
      </section>
    </div>
  );
}

export default Catalogo;
