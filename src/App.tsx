import { useEffect, useState } from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import Encabezado from './componentes/Encabezado';
import PiePagina from './componentes/PiePagina';
import Inicio from './paginas/Inicio';
import Catalogo from './paginas/Catalogo';
import GaleriaFotos from './paginas/GaleriaFotos';
import Internacionales from './paginas/Internacionales';
import Cotiza from './paginas/Cotiza';
import Contacto from './paginas/Contacto';
import { textos } from './idioma/textos';
import { Fuente, Idioma, Tamano, Tema } from './tipos';
import './App.css';

function App() {
  // Estados de los ajustes de la página
  const [idioma, setIdioma] = useState<Idioma>('es');
  const [fuente, setFuente] = useState<Fuente>('moderna');
  const [tamano, setTamano] = useState<Tamano>('normal');
  const [tema, setTema] = useState<Tema>('azul');

  // Según el idioma elegido usamos los textos en español o en inglés
  const t = textos[idioma];

  // Cambia el tamaño de letra de toda la página
  useEffect(() => {
    let tamanoPx = '16px';
    if (tamano === 'pequeno') tamanoPx = '13px';
    if (tamano === 'medio') tamanoPx = '14.5px';
    if (tamano === 'grande') tamanoPx = '18px';
    if (tamano === 'extragrande') tamanoPx = '21px';
    document.documentElement.style.fontSize = tamanoPx;
  }, [tamano]);

  return (
    <HashRouter>
      <div className={'app tema-' + tema + ' fuente-' + fuente}>
        <Encabezado
          t={t}
          idioma={idioma}
          setIdioma={setIdioma}
          fuente={fuente}
          setFuente={setFuente}
          tamano={tamano}
          setTamano={setTamano}
          tema={tema}
          setTema={setTema}
        />

        <main>
          <Routes>
            <Route path="/" element={<Inicio t={t} idioma={idioma} />} />
            <Route path="/catalogo" element={<Catalogo t={t} idioma={idioma} />} />
            <Route path="/galeria" element={<GaleriaFotos t={t} />} />
            <Route path="/internacionales" element={<Internacionales t={t} />} />
            <Route path="/cotiza" element={<Cotiza t={t} />} />
            <Route path="/contacto" element={<Contacto t={t} idioma={idioma} />} />
          </Routes>
        </main>

        <PiePagina t={t} idioma={idioma} />
      </div>
    </HashRouter>
  );
}

export default App;
