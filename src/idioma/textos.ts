// traduccion Español, Ingles
// En los componentes usamos:  const t = textos[idioma];  y luego  t.inicio

export const textos = {
  es: {
    // menú
    inicio: 'Inicio', catalogo: 'Catálogo', galeria: 'Galería', internacionales: 'Internacionales',
    cotiza: 'Cotiza', contacto: 'Contacto', menu: 'Menú',
    // ajustes
    ajustes: 'Ajustes', idioma: 'Idioma', fuente: 'Tipo de letra', tamano: 'Tamaño de letra', tema: 'Colores',
    moderna: 'Moderna', clasica: 'Clásica', tecnica: 'Técnica',
    pequeno: 'Pequeño', medio: 'Medio', normal: 'Normal', grande: 'Grande', extragrande: 'Extragrande',
    azul: 'Azul', naranja: 'Naranja', verde: 'Verde', oscuro: 'Oscuro',
    // inicio
    eslogan: 'Tu próximo celular, al mejor precio',
    verCatalogo: 'Ver catálogo', cotizaAhora: 'Cotiza ahora',
    porQue: '¿Por qué comprar con nosotros?',
    beneficio1: 'Garantía', beneficio1Texto: '12 meses de garantía en todos los equipos nuevos.',
    beneficio2: 'Pago fácil', beneficio2Texto: 'Paga en efectivo, con QR o con tarjeta.',
    beneficio3: 'Envíos', beneficio3Texto: 'Enviamos a todo el país.',
    beneficio4: 'Plan renove', beneficio4Texto: 'Entrega tu celular usado como parte de pago.',
    ofertas: 'Ofertas destacadas', verTodos: 'Ver todos los celulares',
    // catálogo
    tituloCatalogo: 'Catálogo de celulares', subCatalogo: 'Busca tu celular por nombre o por gama.',
    buscar: 'Buscar celular...', todas: 'Todas', alta: 'Gama alta', media: 'Gama media', economica: 'Económico',
    encontrados: 'celulares encontrados', sinResultados: 'No se encontraron celulares.',
    verCaracteristicas: 'Ver características', ocultar: 'Ocultar',
    pantalla: 'Pantalla', camara: 'Cámara', bateria: 'Batería', memoria: 'Memoria', cotizar: 'Cotizar',
    // galería
    tituloGaleria: 'Galería de fotos', subGaleria: 'Haz clic en una foto para ver sus características.',
    caracteristicas: 'Características', precio: 'Precio',
    // celulares internacionales (API)
    tituloInternacionales: 'Celulares internacionales',
    subInternacionales: 'Información obtenida en tiempo real desde la API https://dummyjson.com',
    cargando: 'Cargando...', errorApi: 'No se pudo cargar la información de la API.',
    reintentar: 'Reintentar', calificacion: 'Calificación', aprox: 'aprox.',
    // cotiza
    tituloCotiza: 'Cotiza tu celular', subCotiza: 'Llena el formulario y tu pedido aparecerá en la lista.',
    nombre: 'Nombre completo', correo: 'Correo electrónico', telefono: 'Teléfono', modelo: 'Modelo',
    elige: 'Elige un modelo', cantidad: 'Cantidad', pago: 'Forma de pago',
    efectivo: 'Efectivo', qr: 'QR', tarjeta: 'Tarjeta', enviar: 'Enviar pedido',
    exito: '¡Pedido registrado!', errorCampos: 'Completa todos los campos.',
    errorCorreo: 'El correo no es válido.', errorCantidad: 'La cantidad debe ser mayor a 0.',
    listaPedidos: 'Pedidos registrados', sinPedidos: 'Todavía no hay pedidos.', eliminar: 'Eliminar', total: 'Total',
    // contacto
    tituloContacto: 'Contacto y ubicación', subContacto: 'Visítanos en nuestra tienda.',
    direccion: 'Dirección', horario: 'Horario', abrirMapa: 'Abrir en Google Maps',
    // pie de página
    derechos: 'Todos los derechos reservados.', proyecto: 'Proyecto de la materia INF460', hechoPor: 'Hecho por',
  },
  en: {
    inicio: 'Home', catalogo: 'Catalog', galeria: 'Gallery', internacionales: 'International',
    cotiza: 'Get a quote', contacto: 'Contact', menu: 'Menu',
    ajustes: 'Settings', idioma: 'Language', fuente: 'Font', tamano: 'Font size', tema: 'Colors',
    moderna: 'Modern', clasica: 'Classic', tecnica: 'Technical',
    pequeno: 'Small', medio: 'Medium', normal: 'Normal', grande: 'Large', extragrande: 'Extra large',
    azul: 'Blue', naranja: 'Orange', verde: 'Green', oscuro: 'Dark',
    eslogan: 'Your next phone, at the best price',
    verCatalogo: 'View catalog', cotizaAhora: 'Get a quote',
    porQue: 'Why buy from us?',
    beneficio1: 'Warranty', beneficio1Texto: '12 months of warranty on all new devices.',
    beneficio2: 'Easy payment', beneficio2Texto: 'Pay with cash, QR or card.',
    beneficio3: 'Shipping', beneficio3Texto: 'We ship to the whole country.',
    beneficio4: 'Trade-in', beneficio4Texto: 'Hand in your used phone as part of the payment.',
    ofertas: 'Featured phones', verTodos: 'See all phones',
    tituloCatalogo: 'Phone catalog', subCatalogo: 'Search your phone by name or by range.',
    buscar: 'Search phone...', todas: 'All', alta: 'High-end', media: 'Mid-range', economica: 'Budget',
    encontrados: 'phones found', sinResultados: 'No phones found.',
    verCaracteristicas: 'View features', ocultar: 'Hide',
    pantalla: 'Display', camara: 'Camera', bateria: 'Battery', memoria: 'Memory', cotizar: 'Get quote',
    tituloGaleria: 'Photo gallery', subGaleria: 'Click a photo to see its features.',
    caracteristicas: 'Features', precio: 'Price',
    tituloInternacionales: 'International phones',
    subInternacionales: 'Information taken in real time from the API https://dummyjson.com',
    cargando: 'Loading...', errorApi: 'Could not load the information from the API.',
    reintentar: 'Retry', calificacion: 'Rating', aprox: 'approx.',
    tituloCotiza: 'Get a quote for your phone', subCotiza: 'Fill in the form and your order will appear in the list.',
    nombre: 'Full name', correo: 'Email', telefono: 'Phone', modelo: 'Model',
    elige: 'Choose a model', cantidad: 'Quantity', pago: 'Payment method',
    efectivo: 'Cash', qr: 'QR', tarjeta: 'Card', enviar: 'Send order',
    exito: 'Order saved!', errorCampos: 'Fill in all the fields.',
    errorCorreo: 'The email is not valid.', errorCantidad: 'Quantity must be greater than 0.',
    listaPedidos: 'Saved orders', sinPedidos: 'There are no orders yet.', eliminar: 'Delete', total: 'Total',
    tituloContacto: 'Contact and location', subContacto: 'Visit us at our store.',
    direccion: 'Address', horario: 'Opening hours', abrirMapa: 'Open in Google Maps',
    derechos: 'All rights reserved.', proyecto: 'INF460 course project', hechoPor: 'Made by',
  },
};

// Tipo de los textos (lo usamos en las props de los componentes)
export type Textos = typeof textos.es;
