import { useState } from 'react';
import { Link } from 'react-router-dom';
import Menu from './Menu';
import Ajustes from './Ajustes';
import { empresa } from '../datos/empresa';
import { Fuente, Idioma, Tamano, Tema } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
  idioma: Idioma;
  setIdioma: (valor: Idioma) => void;
  fuente: Fuente;
  setFuente: (valor: Fuente) => void;
  tamano: Tamano;
  setTamano: (valor: Tamano) => void;
  tema: Tema;
  setTema: (valor: Tema) => void;
}

// Encabezado: logo + menú + botón de ajustes. Aparece en todas las páginas.
function Encabezado(props: Props) {
  const [verAjustes, setVerAjustes] = useState(false);

  return (
    <header className="encabezado">
      <div className="contenedor fila-encabezado">
        <Link to="/" className="logo">
          📱 {empresa.nombre}
        </Link>
        <Menu t={props.t} />
        <button className="boton-ajustes" onClick={() => setVerAjustes(!verAjustes)}>
          ⚙️ {props.t.ajustes}
        </button>
      </div>
      {verAjustes && (
        <div className="contenedor">
          <Ajustes {...props} />
        </div>
      )}
    </header>
  );
}

export default Encabezado;
