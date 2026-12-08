import { useState } from 'react';
import CabeceraPagina from '../componentes/CabeceraPagina';
import Formulario from '../componentes/Formulario';
import ListaPedidos from '../componentes/ListaPedidos';
import { Pedido } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
}

// Página con el formulario y la lista de pedidos
function Cotiza({ t }: Props) {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  const agregarPedido = (pedido: Pedido) => {
    setPedidos([pedido, ...pedidos]);
  };

  const eliminarPedido = (id: number) => {
    setPedidos(pedidos.filter((p) => p.id !== id));
  };

  return (
    <div>
      <CabeceraPagina titulo={t.tituloCotiza} subtitulo={t.subCotiza} />
      <section className="seccion">
        <div className="contenedor dos-columnas">
          <Formulario t={t} agregarPedido={agregarPedido} />
          <div>
            <h2>
              {t.listaPedidos} ({pedidos.length})
            </h2>
            <ListaPedidos pedidos={pedidos} t={t} eliminarPedido={eliminarPedido} />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Cotiza;
