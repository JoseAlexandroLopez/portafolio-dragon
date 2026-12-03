import { TIPOS_OBRA } from '../data/opciones'
import { enIdioma } from './enIdioma'

// "Pintura · Óleo sobre lienzo · 2025", con lo que haya.
export function detalleObra(obra, idioma) {
  return [
    TIPOS_OBRA[obra.tipo]?.[idioma],
    enIdioma(obra, 'tecnica', idioma),
    obra.anio,
  ]
    .filter(Boolean)
    .join(' · ')
}
