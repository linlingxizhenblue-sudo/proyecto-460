interface Props {
  titulo: string;
  subtitulo: string;
}

// Título que aparece arriba en las páginas complementarias
function CabeceraPagina({ titulo, subtitulo }: Props) {
  return (
    <section className="cabecera-pagina">
      <div className="contenedor">
        <h1>{titulo}</h1>
        <p>{subtitulo}</p>
      </div>
    </section>
  );
}

export default CabeceraPagina;
