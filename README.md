# 📱 IsaKari Cell – Página de una tienda de celulares

Proyecto de la materia **INF460**. Hecho con **React + TypeScript + CSS** (Create React App).

## Cómo ejecutarlo

Necesitas [Node.js](https://nodejs.org). Dentro de la carpeta del proyecto (donde está `package.json`):

```bash
npm install
npm start
```

Se abre en http://localhost:3000

## Requisitos del proyecto

| Requisito | Dónde está |
|---|---|
| React + TypeScript + CSS | Todo `src/` (archivos `.tsx` y `.ts`), estilos en `src/App.css` |
| Al menos 5 páginas | 6 páginas en `src/paginas/`: Inicio, Catálogo, Galería, Internacionales, Cotiza, Contacto |
| Al menos 10 componentes | 14 componentes en `src/componentes/` |
| Página principal + menú en todas las páginas | `Encabezado` y `Menu` (con `react-router-dom`) |
| Responsive (computador y celular) | `@media` al final de `App.css` (menú ☰ en celular) |
| Cambiar tipo y tamaño de letra | Botón ⚙️ Ajustes: 3 tipos de letra y 5 tamaños |
| Idioma español / inglés | Ajustes → Idioma (`src/idioma/textos.ts`) |
| 3 combinaciones de color | Azul, Naranja, Verde y Oscuro (`App.css`) |
| Banner, menú, sección de información, pie de página | `Banner`, `Menu`, secciones de cada página, `PiePagina` |
| Galería de fotos con características | Página Galería (`Galeria.tsx`) |
| Mapa geográfico | Página Contacto (`Mapa.tsx`, Google Maps) |
| Formulario, listas e imágenes | Página Cotiza (`Formulario.tsx`, `ListaPedidos.tsx`) y Catálogo (`ListaCelulares.tsx`) |
| Información de una API | Página Internacionales: API https://dummyjson.com (celulares con foto y precio) |

## Componentes

`Encabezado`, `Menu`, `Ajustes`, `Banner`, `CabeceraPagina`, `Beneficio`, `PiePagina`, `TarjetaCelular`, `ListaCelulares`, `Galeria`, `Mapa`, `Formulario`, `ListaPedidos`, `TarjetaImportado`

## Estructura

```
src/
├── componentes/   componentes reutilizables
├── paginas/       las 6 páginas
├── datos/         celulares.ts y empresa.ts
├── idioma/        textos.ts (español e inglés)
├── tipos.ts       tipos de TypeScript
├── App.tsx        rutas y ajustes de la página
├── App.css        estilos
└── index.tsx
public/img/        imágenes de los celulares
```

Para cambiar el nombre o la dirección de la empresa: `src/datos/empresa.ts`.
Las imágenes de `public/img` se pueden reemplazar por fotos reales (mismo nombre de archivo o cambiando el nombre en `celulares.ts`).

## Subir a GitHub

```bash
git init
git add .
git commit -m "Proyecto INF460"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/isakari-cell-inf460.git
git push -u origin main
```
