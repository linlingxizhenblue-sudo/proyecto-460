import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Celular, Idioma } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  celular: Celular;
  t: Textos;
  idioma: Idioma;
}

// Tarjeta con la foto, el precio y las características de un celular
function TarjetaCelular({ celular, t, idioma }: Props) {
  const [verMas, setVerMas] = useState(false);

  return (
    <div className="tarjeta tarjeta-celular">
      <img src={process.env.PUBLIC_URL + '/img/' + celular.imagen} alt={celular.nombre} />
      <h3>
        {celular.marca} {celular.nombre}
      </h3>
      <p className="descripcion">{idioma === 'es' ? celular.descripcionEs : celular.descripcionEn}</p>
      <p className="precio">Bs {celular.precio}</p>

      {verMas && (
        <ul className="caracteristicas">
          <li>📺 {t.pantalla}: {celular.pantalla}</li>
          <li>📷 {t.camara}: {celular.camara}</li>
          <li>🔋 {t.bateria}: {celular.bateria}</li>
          <li>💾 {t.memoria}: {celular.memoria}</li>
        </ul>
      )}

      <button className="boton boton-claro" onClick={() => setVerMas(!verMas)}>
        {verMas ? t.ocultar : t.verCaracteristicas}
      </button>
      <Link to="/cotiza" className="boton">
        {t.cotizar}
      </Link>
    </div>
  );
}

export default TarjetaCelular;
