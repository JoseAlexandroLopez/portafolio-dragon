import { IDIOMA } from './idiomaPanel'

// Textos que se repiten en varias pantallas del panel.

const CAMPOS = {
  es: {
    titulo: 'Título',
    descripcion: 'Descripción',
    imagen: 'Imagen',
    tipo: 'Tipo',
    anio: 'Año',
    fechaAyuda: 'Puedes poner solo el año (2021), el mes (2026-11) o el día (2026-03-10).',
    publicado: 'Publicado',
    destacado: 'Destacado',
    notaPrevia: 'Así se verá en el sitio',
  },
  en: {
    titulo: 'Title',
    descripcion: 'Description',
    imagen: 'Image',
    tipo: 'Type',
    anio: 'Year',
    fechaAyuda: 'You can use just the year (2021), the month (2026-11) or the day (2026-03-10).',
    publicado: 'Published',
    destacado: 'Featured',
    notaPrevia: 'This is how it will look on the site',
  },
}

const SUBIDA = {
  es: {
    formato: 'Solo se aceptan imágenes JPG, PNG o WebP.',
    imagen: 'No pude leer esta imagen. Prueba con otra.',
    webp: 'Este navegador no puede crear WebP. Usa Chrome, Edge o Firefox.',
    pdf: 'Este archivo no es un PDF.',
    tamano: 'El archivo pesa demasiado.',
    permiso: 'No tienes permiso. Cierra la sesión y vuelve a entrar.',
    conexion: 'Se cortó la conexión. Inténtalo otra vez.',
    subida: 'No se pudo subir. Inténtalo otra vez.',
  },
  en: {
    formato: 'Only JPG, PNG or WebP images are accepted.',
    imagen: 'I could not read this image. Try another one.',
    webp: 'This browser cannot create WebP. Use Chrome, Edge or Firefox.',
    pdf: 'This file is not a PDF.',
    tamano: 'The file is too large.',
    permiso: 'You have no permission. Sign out and sign in again.',
    conexion: 'The connection was lost. Try again.',
    subida: 'The upload failed. Try again.',
  },
}

export const COMUNES = CAMPOS[IDIOMA]
export const ERRORES_SUBIDA = SUBIDA[IDIOMA]
