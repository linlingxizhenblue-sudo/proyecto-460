import { useState } from 'react';
import { celulares } from '../datos/celulares';
import { Pedido } from '../tipos';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
  agregarPedido: (pedido: Pedido) => void;
}

// Formulario para pedir una cotización
function Formulario({ t, agregarPedido }: Props) {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [telefono, setTelefono] = useState('');
  const [celular, setCelular] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [pago, setPago] = useState('qr');
  const [mensaje, setMensaje] = useState('');
  const [hayError, setHayError] = useState(false);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();

    // Validaciones simples
    if (nombre === '' || correo === '' || telefono === '' || celular === '') {
      setMensaje(t.errorCampos);
      setHayError(true);
      return;
    }
    if (!correo.includes('@')) {
      setMensaje(t.errorCorreo);
      setHayError(true);
      return;
    }
    if (cantidad < 1) {
      setMensaje(t.errorCantidad);
      setHayError(true);
      return;
    }

    const nuevoPedido: Pedido = {
      id: Date.now(),
      nombre: nombre,
      correo: correo,
      telefono: telefono,
      celular: celular,
      cantidad: cantidad,
      pago: pago,
    };
    agregarPedido(nuevoPedido);

    // Limpiamos el formulario
    setNombre('');
    setCorreo('');
    setTelefono('');
    setCelular('');
    setCantidad(1);
    setMensaje(t.exito);
    setHayError(false);
  };

  return (
    <form className="tarjeta formulario" onSubmit={enviar}>
      <label>{t.nombre}</label>
      <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} />

      <label>{t.correo}</label>
      <input type="text" value={correo} onChange={(e) => setCorreo(e.target.value)} />

      <label>{t.telefono}</label>
      <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} />

      <label>{t.modelo}</label>
      <select value={celular} onChange={(e) => setCelular(e.target.value)}>
        <option value="">{t.elige}</option>
        {celulares.map((c) => (
          <option key={c.id} value={c.id}>
            {c.marca} {c.nombre} - Bs {c.precio}
          </option>
        ))}
      </select>

      <label>{t.cantidad}</label>
      <input type="number" min="1" value={cantidad} onChange={(e) => setCantidad(Number(e.target.value))} />

      <label>{t.pago}</label>
      <select value={pago} onChange={(e) => setPago(e.target.value)}>
        <option value="efectivo">{t.efectivo}</option>
        <option value="qr">{t.qr}</option>
        <option value="tarjeta">{t.tarjeta}</option>
      </select>

      {mensaje !== '' && <p className={hayError ? 'mensaje error' : 'mensaje exito'}>{mensaje}</p>}

      <button type="submit" className="boton">
        {t.enviar}
      </button>
    </form>
  );
}

export default Formulario;
