import { celulares } from '../datos/celulares';
import { Pedido } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  pedidos: Pedido[];
  t: Textos;
  eliminarPedido: (id: number) => void;
}

// Lista de pedidos que el usuario fue agregando (con la imagen del celular)
function ListaPedidos({ pedidos, t, eliminarPedido }: Props) {
  if (pedidos.length === 0) {
    return <p className="vacio">{t.sinPedidos}</p>;
  }

  return (
    <div>
      {pedidos.map((pedido) => {
        // Buscamos el celular elegido para mostrar su foto y calcular el total
        const celular = celulares.find((c) => c.id === Number(pedido.celular));

        return (
          <div key={pedido.id} className="tarjeta pedido">
            {celular && <img src={process.env.PUBLIC_URL + '/img/' + celular.imagen} alt={celular.nombre} />}
            <div>
              <h3>{pedido.nombre}</h3>
              <p>
                {celular?.marca} {celular?.nombre} x {pedido.cantidad}
              </p>
              <p>
                {pedido.correo} · {pedido.telefono} · {pedido.pago}
              </p>
              {celular && (
                <p className="precio">
                  {t.total}: Bs {celular.precio * pedido.cantidad}
                </p>
              )}
              <button className="boton boton-rojo" onClick={() => eliminarPedido(pedido.id)}>
                {t.eliminar}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ListaPedidos;
