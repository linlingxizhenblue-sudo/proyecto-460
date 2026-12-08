import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Textos } from '../idioma/textos';

interface Props {
  t: Textos;
}

// Menú de opciones. En celular se muestra con el botón ☰
function Menu({ t }: Props) {
  const [abierto, setAbierto] = useState(false);

  const claseEnlace = ({ isActive }: { isActive: boolean }) => (isActive ? 'enlace activo' : 'enlace');

  return (
    <nav className="menu">
      <button className="boton-menu" onClick={() => setAbierto(!abierto)}>
        ☰ {t.menu}
      </button>
      <ul className={abierto ? 'lista-menu abierto' : 'lista-menu'} onClick={() => setAbierto(false)}>
        <li><NavLink to="/" end className={claseEnlace}>{t.inicio}</NavLink></li>
        <li><NavLink to="/catalogo" className={claseEnlace}>{t.catalogo}</NavLink></li>
        <li><NavLink to="/galeria" className={claseEnlace}>{t.galeria}</NavLink></li>
        <li><NavLink to="/internacionales" className={claseEnlace}>{t.internacionales}</NavLink></li>
        <li><NavLink to="/cotiza" className={claseEnlace}>{t.cotiza}</NavLink></li>
        <li><NavLink to="/contacto" className={claseEnlace}>{t.contacto}</NavLink></li>
      </ul>
    </nav>
  );
}

export default Menu;
