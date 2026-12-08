interface Props {
  icono: string;
  titulo: string;
  texto: string;
}

// Tarjeta pequeña con un beneficio de la tienda
function Beneficio({ icono, titulo, texto }: Props) {
  return (
    <div className="tarjeta beneficio">
      <div className="icono">{icono}</div>
      <h3>{titulo}</h3>
      <p>{texto}</p>
    </div>
  );
}

export default Beneficio;
