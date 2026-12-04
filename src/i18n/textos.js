import { en } from './en'
import { es } from './es'

// TEXTOS[idioma].contacto.intro
// En un componente del sitio es más corto useTextos() (lib/useIdioma.js).
export const TEXTOS = { es, en }

// { clave: { es, en } } de un grupo de "opciones". Lo usan las listas del panel.
export function opciones(grupo) {
  return Object.fromEntries(
    Object.keys(es.opciones[grupo]).map((clave) => [
      clave,
      { es: es.opciones[grupo][clave], en: en.opciones[grupo][clave] },
    ]),
  )
}
