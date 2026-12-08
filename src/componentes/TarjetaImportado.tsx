import { Importado } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  celular: Importado;
  t: Textos;
}

// Tarjeta de un celular que viene de la API
function TarjetaImportado({ celular, t }: Props) {
  // El precio de la API está en dólares. Lo convertimos a bolivianos (1 dólar = 6.96 Bs)
  const precioBs = Math.round(celular.price * 6.96);

  return (
    <div className="tarjeta tarjeta-importado">
      <img src={celular.thumbnail} alt={celular.title} />
      <h3>{celular.title}</h3>
      <p>{celular.brand}</p>
      <p className="descripcion">{celular.description}</p>
      <p>
        ⭐ {t.calificacion}: {celular.rating}
      </p>
      <p className="precio">US$ {celular.price}</p>
      <p>
        {t.aprox} Bs {precioBs}
      </p>
    </div>
  );
}

export default TarjetaImportado;
