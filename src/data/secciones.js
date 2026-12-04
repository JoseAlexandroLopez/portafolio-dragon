// Secciones del sitio. Sus textos están en src/i18n, con la misma clave.
// "numero" es null en las páginas sin número.
// "parteDe" indica que la sección no tiene ícono propio en la columna del dragón.
export const SECCIONES = {
  inicio: {
    ruta: '/',
    numero: null,
    icono: 'ojo',
  },
  // No es una página: es una sección dentro de Inicio.
  sobreMi: {
    ruta: '/#sobre-mi',
    ancla: 'sobre-mi',
    parteDe: 'inicio',
    numero: null,
    icono: 'persona',
    papel: true, // fondo washi
  },
  habilidades: {
    ruta: '/habilidades',
    numero: '01',
    icono: 'sol',
  },
  proyectos: {
    ruta: '/proyectos',
    numero: '02',
    icono: 'carpeta',
    papel: true, // fondo washi
  },
  trayectoria: {
    ruta: '/trayectoria',
    numero: '03',
    icono: 'montana',
  },
  // No es una página: es una sección dentro de Trayectoria.
  certificados: {
    ruta: '/trayectoria#certificados',
    ancla: 'certificados',
    numero: '04',
    icono: 'medalla',
    papel: true,
  },
  flox: {
    ruta: '/flox',
    numero: '05',
    icono: 'play',
  },
  fueraDelCodigo: {
    ruta: '/fuera-del-codigo',
    numero: '06',
    icono: 'mando',
  },
  contacto: {
    ruta: '/contacto',
    numero: '07',
    icono: 'carta',
  },
}

// Enlace al expediente de un proyecto.
export function rutaProyecto(slug) {
  return `${SECCIONES.proyectos.ruta}/${slug}`
}
