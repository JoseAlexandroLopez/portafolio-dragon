import { use } from 'react'
import { ContextoIdioma } from '../i18n/idioma'
import { TEXTOS } from '../i18n/textos'
import { enIdioma } from './enIdioma'

// Idioma activo: 'es' o 'en'.
export function useIdioma() {
  return use(ContextoIdioma).idioma
}

// cambiarIdioma('en')
export function useCambiarIdioma() {
  return use(ContextoIdioma).cambiarIdioma
}

// Textos fijos en el idioma activo: const t = useTextos().contacto
export function useTextos() {
  return TEXTOS[useIdioma()]
}

// Textos de una fila de Supabase en el idioma activo:
//   const t = useT(proyecto)
//   t('titulo')  ->  titulo_es (o titulo_en; si está vacío, el español)
// Con una fila que todavía no carga, devuelve ''.
export function useT(fila) {
  const idioma = useIdioma()
  return (campo) => (fila && enIdioma(fila, campo, idioma)) ?? ''
}
