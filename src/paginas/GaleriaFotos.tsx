import CabeceraPagina from '../componentes/CabeceraPagina';
import Galeria from '../componentes/Galeria';
import { celulares } from '../datos/celulares';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
}

// Página de la galería de fotos
function GaleriaFotos({ t }: Props) {
  return (
    <div>
      <CabeceraPagina titulo={t.tituloGaleria} subtitulo={t.subGaleria} />
      <section className="seccion">
        <div className="contenedor">
          <Galeria celulares={celulares} t={t} />
        </div>
      </section>
    </div>
  );
}

export default GaleriaFotos;
