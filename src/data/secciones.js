// Idioma activo. Más adelante lo cambiará el selector ES/EN.
export const IDIOMA = 'es'

// "numero" es null en las páginas sin número.
// "parteDe" indica que la sección no tiene ícono propio en la columna del dragón.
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
  // No es una página: es una sección dentro de Inicio.
  sobreMi: {
    ruta: '/#sobre-mi',
    ancla: 'sobre-mi',
    parteDe: 'inicio',
    numero: null,
    icono: 'persona',
    nombre: {
      es: 'Quién está detrás del dragón',
      en: 'Who is behind the dragon',
    },
    titulo: { es: 'Hola, soy Alexandro.', en: 'Hi, I am Alexandro.' },
    papel: true, // fondo washi
  },
  habilidades: {
    ruta: '/habilidades',
    numero: '01',
    icono: 'sol',
    nombre: { es: 'Habilidades', en: 'Skills' },
    titulo: { es: 'Mi sol de técnicas', en: 'My sun of skills' },
    tituloPestana: {
      es: 'Habilidades · Alexandro López',
      en: 'Skills · Alexandro López',
    },
  },
  proyectos: {
    ruta: '/proyectos',
    numero: '02',
    icono: 'carpeta',
    nombre: { es: 'Proyectos', en: 'Projects' },
    titulo: { es: 'Expedientes', en: 'Case files' },
    tituloPestana: {
      es: 'Proyectos · Alexandro López',
      en: 'Projects · Alexandro López',
    },
    papel: true, // fondo washi
  },
  trayectoria: {
    ruta: '/trayectoria',
    numero: '03',
    icono: 'montana',
    nombre: { es: 'Trayectoria', en: 'Career' },
    titulo: { es: 'El camino hasta aquí', en: 'The road so far' },
    tituloPestana: {
      es: 'Trayectoria · Alexandro López',
      en: 'Career · Alexandro López',
    },
  },
  // No es una página: es una sección dentro de Trayectoria.
  certificados: {
    ruta: '/trayectoria#certificados',
    ancla: 'certificados',
    numero: '04',
    icono: 'medalla',
    nombre: { es: 'Certificados', en: 'Certificates' },
    titulo: { es: 'Mi libro de sellos', en: 'My book of seals' },
    papel: true,
  },
  flox: {
    ruta: '/flox',
    numero: '05',
    icono: 'play',
    nombre: { es: 'FLOX', en: 'FLOX' },
    titulo: {
      es: 'FLOX · Vende más y pierde menos',
      en: 'FLOX · Sell more, lose less',
    },
    tituloPestana: {
      es: 'FLOX · Alexandro López',
      en: 'FLOX · Alexandro López',
    },
  },
  fueraDelCodigo: {
    ruta: '/fuera-del-codigo',
    numero: '06',
    icono: 'mando',
    nombre: { es: 'Fuera del código', en: 'Beyond the code' },
    titulo: {
      es: 'Lo que hago cuando cierro la laptop',
      en: 'What I do when I close the laptop',
    },
    tituloPestana: {
      es: 'Fuera del código · Alexandro López',
      en: 'Beyond the code · Alexandro López',
    },
  },
  contacto: {
    ruta: '/contacto',
    numero: '07',
    icono: 'carta',
    nombre: { es: 'Contacto', en: 'Contact' },
    titulo: {
      es: '¿Construimos algo juntos?',
      en: 'Shall we build something together?',
    },
    tituloPestana: {
      es: 'Contacto · Alexandro López',
      en: 'Contact · Alexandro López',
    },
  },
}

// Enlace al expediente de un proyecto.
export function rutaProyecto(slug) {
  return `${SECCIONES.proyectos.ruta}/${slug}`
}
