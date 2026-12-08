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

// Panel para cambiar el idioma, la letra, el tamaño y los colores de toda la web
function Ajustes(props: Props) {
  const t = props.t;

  return (
    <div className="ajustes">
      <label>
        {t.idioma}
        <select value={props.idioma} onChange={(e) => props.setIdioma(e.target.value as Idioma)}>
          <option value="es">Español</option>
          <option value="en">English</option>
        </select>
      </label>

      <label>
        {t.fuente}
        <select value={props.fuente} onChange={(e) => props.setFuente(e.target.value as Fuente)}>
          <option value="moderna">{t.moderna}</option>
          <option value="clasica">{t.clasica}</option>
          <option value="tecnica">{t.tecnica}</option>
        </select>
      </label>

      <label>
        {t.tamano}
        <select value={props.tamano} onChange={(e) => props.setTamano(e.target.value as Tamano)}>
          <option value="pequeno">{t.pequeno}</option>
          <option value="medio">{t.medio}</option>
          <option value="normal">{t.normal}</option>
          <option value="grande">{t.grande}</option>
          <option value="extragrande">{t.extragrande}</option>
        </select>
      </label>

      <label>
        {t.tema}
        <select value={props.tema} onChange={(e) => props.setTema(e.target.value as Tema)}>
          <option value="azul">{t.azul}</option>
          <option value="naranja">{t.naranja}</option>
          <option value="verde">{t.verde}</option>
          <option value="oscuro">{t.oscuro}</option>
        </select>
      </label>
    </div>
  );
}

export default Ajustes;
