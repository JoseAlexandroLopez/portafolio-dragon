import { createContext } from 'react'
import { TEXTOS } from './textos'

const CLAVE = 'dragon-idioma'
const POR_DEFECTO = 'es'

const existe = (idioma) => Object.hasOwn(TEXTOS, idioma)

// Sin proveedor (en el panel) siempre es español.
export const ContextoIdioma = createContext({
  idioma: POR_DEFECTO,
  cambiarIdioma: () => {},
})

// Sin almacenamiento, solo se recuerda hasta recargar.
let elegido = null

// El que eligió la persona; si no, el primero de su navegador que exista; si no,
// español.
export function leerIdioma() {
  try {
    elegido = localStorage.getItem(CLAVE) ?? elegido
  } catch {
    // Está bloqueado.
  }
  if (existe(elegido)) return elegido
  const delNavegador = (navigator.languages ?? [navigator.language]).map(
    (codigo) => codigo.slice(0, 2).toLowerCase(),
  )
  return delNavegador.find(existe) ?? POR_DEFECTO
}

export function guardarIdioma(idioma) {
  elegido = idioma
  try {
    localStorage.setItem(CLAVE, idioma)
  } catch {
    // Está lleno o bloqueado.
  }
}
