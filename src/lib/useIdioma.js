import { IDIOMA } from '../data/secciones'
import { enIdioma } from './enIdioma'

// Por ahora siempre es español. En la Parte 4 leerá el selector ES/EN:
// solo habrá que cambiar esta función.
export function useIdioma() {
  return IDIOMA
}

// Textos de una fila de Supabase en el idioma activo:
//   const t = useT(proyecto)
//   t('titulo')  ->  titulo_es (o titulo_en; si falta, el español)
// Con una fila que todavía no carga, devuelve ''.
export function useT(fila) {
  const idioma = useIdioma()
  return (campo) => (fila && enIdioma(fila, campo, idioma)) ?? ''
}
