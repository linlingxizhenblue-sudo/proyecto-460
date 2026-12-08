import { useState } from 'react';
import { Celular } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  celulares: Celular[];
  t: Textos;
}

// Galería de fotos: al hacer clic en una foto se muestran sus características
function Galeria({ celulares, t }: Props) {
  const [seleccionado, setSeleccionado] = useState<Celular>(celulares[0]);

  return (
    <div>
      <div className="detalle-galeria tarjeta">
        <img src={process.env.PUBLIC_URL + '/img/' + seleccionado.imagen} alt={seleccionado.nombre} />
        <div>
          <h2>
            {seleccionado.marca} {seleccionado.nombre}
          </h2>
          <h3>{t.caracteristicas}</h3>
          <ul>
            <li>📺 {t.pantalla}: {seleccionado.pantalla}</li>
            <li>📷 {t.camara}: {seleccionado.camara}</li>
            <li>🔋 {t.bateria}: {seleccionado.bateria}</li>
            <li>💾 {t.memoria}: {seleccionado.memoria}</li>
          </ul>
          <p className="precio">
            {t.precio}: Bs {seleccionado.precio}
          </p>
        </div>
      </div>

      <div className="miniaturas">
        {celulares.map((celular) => (
          <img
            key={celular.id}
            src={process.env.PUBLIC_URL + '/img/' + celular.imagen}
            alt={celular.nombre}
            className={celular.id === seleccionado.id ? 'miniatura elegida' : 'miniatura'}
            onClick={() => setSeleccionado(celular)}
          />
        ))}
      </div>
    </div>
  );
}

export default Galeria;
