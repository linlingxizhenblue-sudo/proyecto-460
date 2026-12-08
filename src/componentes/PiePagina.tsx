import { empresa } from '../datos/empresa';
import { Idioma } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
  idioma: Idioma;
}

// Pie de página
function PiePagina({ t, idioma }: Props) {
  return (
    <footer className="pie">
      <div className="contenedor">
        <p>📍 {empresa.direccion}</p>
        <p>📞 {empresa.telefono} · ✉️ {empresa.correo}</p>
        <p>🕘 {idioma === 'es' ? empresa.horarioEs : empresa.horarioEn}</p>
        <p className="derechos">
          © 2026 {empresa.nombre}. {t.derechos}
        </p>
        <p className="derechos">
          {t.proyecto} · {t.hechoPor} {empresa.autoras}
        </p>
      </div>
    </footer>
  );
}

export default PiePagina;
