import { lazy } from 'react'
import { SECCIONES } from '../data/secciones'

// Cada página se descarga aparte, la primera vez que hace falta.
const CARGAR = {
  inicio: () => import('../pages/Inicio'),
  habilidades: () => import('../pages/Habilidades'),
  proyectos: () => import('../pages/Proyectos'),
  proyecto: () => import('../pages/Proyecto'),
  trayectoria: () => import('../pages/Trayectoria'),
  flox: () => import('../pages/Flox'),
  fueraDelCodigo: () => import('../pages/FueraDelCodigo'),
  contacto: () => import('../pages/Contacto'),
  noEncontrada: () => import('../pages/NoEncontrada'),
}

export const PAGINAS = Object.fromEntries(
  Object.entries(CARGAR).map(([id, cargar]) => [id, lazy(cargar)]),
)

// Clave de PAGINAS que corresponde a una dirección.
export function paginaDe(pathname) {
  const ruta = pathname.replace(/\/+$/, '') || '/'
  const id = Object.keys(CARGAR).find((clave) => SECCIONES[clave]?.ruta === ruta)
  if (id) return id
  const esProyecto = ruta.startsWith(`${SECCIONES.proyectos.ruta}/`)
  return esProyecto ? 'proyecto' : 'noEncontrada'
}

// Empieza la descarga antes de que haga falta. Si falla, se verá al abrirla.
function precargar(pathname) {
  if (pathname.startsWith('/guarida')) return
  CARGAR[paginaDe(pathname)]().catch(() => {})
}

const SENALES = ['pointerover', 'focusin', 'touchstart']

// Al acercarse a un enlace del sitio, su página se va descargando.
function alSenalar({ target }) {
  const enlace = target.closest?.('a[href^="/"]')
  if (enlace) precargar(enlace.pathname)
}

// La página con la que se entra no espera a que React arranque.
export function precargarPaginas() {
  precargar(window.location.pathname)
  SENALES.forEach((senal) =>
    window.addEventListener(senal, alSenalar, { passive: true }),
  )
}
