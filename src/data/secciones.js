// Idioma activo. Más adelante lo cambiará el selector ES/EN.
export const IDIOMA = 'es'

// "numero" es null en las páginas sin número.
// "parteDe" indica que la página no tiene ícono propio en la columna del dragón.
export const SECCIONES = {
  inicio: {
    ruta: '/',
    numero: null,
    icono: 'ojo',
    nombre: { es: 'Inicio', en: 'Home' },
    titulo: { es: 'Despierta al dragón', en: 'Wake the dragon' },
    tituloPestana: {
      es: 'Alexandro López · Ingeniero de Sistemas',
      en: 'Alexandro López · Systems Engineer',
    },
  },
  sobreMi: {
    ruta: '/sobre-mi',
    parteDe: 'inicio',
    numero: null,
    icono: 'persona',
    nombre: {
      es: 'Quién está detrás del dragón',
      en: 'Who is behind the dragon',
    },
    titulo: { es: 'Sobre mí', en: 'About me' },
  },
  habilidades: {
    ruta: '/habilidades',
    numero: '01',
    icono: 'sol',
    nombre: { es: 'Habilidades', en: 'Skills' },
  },
  proyectos: {
    ruta: '/proyectos',
    numero: '02',
    icono: 'carpeta',
    nombre: { es: 'Proyectos', en: 'Projects' },
    papel: true, // fondo washi
  },
  trayectoria: {
    ruta: '/trayectoria',
    numero: '03',
    icono: 'montana',
    nombre: { es: 'Trayectoria', en: 'Career' },
  },
  // No es una página: es una sección dentro de Trayectoria.
  certificados: {
    ruta: '/trayectoria#certificados',
    ancla: 'certificados',
    numero: '04',
    icono: 'medalla',
    nombre: { es: 'Certificados', en: 'Certificates' },
    papel: true,
  },
  flox: {
    ruta: '/flox',
    numero: '05',
    icono: 'play',
    nombre: { es: 'FLOX', en: 'FLOX' },
  },
  fueraDelCodigo: {
    ruta: '/fuera-del-codigo',
    numero: '06',
    icono: 'mando',
    nombre: { es: 'Fuera del código', en: 'Beyond the code' },
  },
  contacto: {
    ruta: '/contacto',
    numero: '07',
    icono: 'carta',
    nombre: { es: 'Contacto', en: 'Contact' },
  },
}
