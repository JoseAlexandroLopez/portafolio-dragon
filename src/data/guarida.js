export const RUTAS_GUARIDA = {
  panel: '/guarida',
  entrar: '/guarida/entrar',
  mensajes: '/guarida/mensajes',
}

// Barra lateral del panel, en orden. "tabla" es la tabla de Supabase que cuenta el resumen.
export const SECCIONES_PANEL = [
  {
    ruta: RUTAS_GUARIDA.panel,
    icono: 'tablero',
    nombre: { es: 'Resumen', en: 'Overview' },
  },
  {
    ruta: '/guarida/proyectos',
    icono: 'carpeta',
    nombre: { es: 'Proyectos', en: 'Projects' },
    tabla: 'proyectos',
  },
  {
    ruta: '/guarida/habilidades',
    icono: 'sol',
    nombre: { es: 'Habilidades', en: 'Skills' },
    tabla: 'habilidades',
  },
  {
    ruta: '/guarida/trayectoria',
    icono: 'montana',
    nombre: { es: 'Trayectoria', en: 'Career' },
    tabla: 'trayectoria',
  },
  {
    ruta: '/guarida/certificados',
    icono: 'medalla',
    nombre: { es: 'Certificados', en: 'Certificates' },
    tabla: 'certificados',
  },
  {
    ruta: '/guarida/fotos',
    icono: 'camara',
    nombre: { es: 'Fotos mías', en: 'My photos' },
    tabla: 'fotos',
  },
  {
    ruta: '/guarida/arte',
    icono: 'cuadro',
    nombre: { es: 'Arte', en: 'Art' },
    tabla: 'obras',
  },
  {
    ruta: '/guarida/videos',
    icono: 'play',
    nombre: { es: 'Videos de FLOX', en: 'FLOX videos' },
    tabla: 'videos',
  },
  {
    ruta: '/guarida/hobbies',
    icono: 'mando',
    nombre: { es: 'Hobbies', en: 'Hobbies' },
    tabla: 'hobbies',
  },
  {
    ruta: '/guarida/cv',
    icono: 'documento',
    nombre: { es: 'CV', en: 'Résumé' },
  },
  {
    ruta: RUTAS_GUARIDA.mensajes,
    icono: 'carta',
    nombre: { es: 'Mensajes', en: 'Messages' },
    tabla: 'mensajes',
  },
  {
    ruta: '/guarida/ajustes',
    icono: 'controles',
    nombre: { es: 'Ajustes', en: 'Settings' },
    tabla: 'ajustes',
  },
]
