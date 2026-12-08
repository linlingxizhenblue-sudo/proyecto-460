import TarjetaCelular from './TarjetaCelular';
import { Celular, Idioma } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  celulares: Celular[];
  t: Textos;
  idioma: Idioma;
}

// Muestra una lista de celulares usando map()
function ListaCelulares({ celulares, t, idioma }: Props) {
  if (celulares.length === 0) {
    return <p className="vacio">{t.sinResultados}</p>;
  }

  return (
    <div className="cuadricula">
      {celulares.map((celular) => (
        <TarjetaCelular key={celular.id} celular={celular} t={t} idioma={idioma} />
      ))}
    </div>
  );
}

export default ListaCelulares;
