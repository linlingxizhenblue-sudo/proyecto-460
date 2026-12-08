// Tipos de TypeScript que usamos en todo el proyecto

export type Idioma = 'es' | 'en';
export type Tamano = 'pequeno' | 'medio' | 'normal' | 'grande' | 'extragrande';
export type Fuente = 'moderna' | 'clasica' | 'tecnica';
export type Tema = 'azul' | 'naranja' | 'verde' | 'oscuro';

export interface Celular {
  id: number;
  marca: string;
  nombre: string;
  precio: number;
  gama: 'alta' | 'media' | 'economica';
  imagen: string;
  descripcionEs: string;
  descripcionEn: string;
  pantalla: string;
  camara: string;
  bateria: string;
  memoria: string;
}

export interface Pedido {
  id: number;
  nombre: string;
  correo: string;
  telefono: string;
  celular: string;
  cantidad: number;
  pago: string;
}

// Datos que devuelve la API https://dummyjson.com (solo los campos que usamos)
export interface Importado {
  id: number;
  title: string;
  brand: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
}
