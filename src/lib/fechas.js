import { TEXTOS } from '../i18n/textos'

// Fechas en texto, completas o no: '2021', '2026-11' o '2026-03-10'.

const REGION = { es: 'es-PE', en: 'en-US' }

export function esFechaValida(fecha) {
  const partes = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(fecha)
  if (!partes) return false
  const [anio, mes, dia] = [partes[1], partes[2] ?? 1, partes[3] ?? 1].map(Number)
  const real = new Date(Date.UTC(anio, mes - 1, dia))
  return real.getUTCMonth() === mes - 1 && real.getUTCDate() === dia
}

// true si "fin" es anterior a "inicio". Compara solo la parte que ambas tienen.
export function terminaAntes(inicio, fin) {
  if (!inicio || !fin) return false
  const largo = Math.min(inicio.length, fin.length)
  return fin.slice(0, largo) < inicio.slice(0, largo)
}

// '2021' -> '2021' · '2025-08' -> 'ago. 2025' · '2026-03-10' -> '10 de marzo de 2026'
export function fechaLegible(fecha, idioma) {
  if (!fecha || !esFechaValida(fecha)) return ''
  if (fecha.length === 4) return fecha
  const formato =
    fecha.length === 7
      ? { month: 'short', year: 'numeric' }
      : { day: 'numeric', month: 'long', year: 'numeric' }
  const [anio, mes, dia = 1] = fecha.split('-').map(Number)
  return new Intl.DateTimeFormat(REGION[idioma], {
    ...formato,
    timeZone: 'UTC',
  }).format(Date.UTC(anio, mes - 1, dia))
}

// Sin fin: 'nov. 2025 – hoy'.
export function periodoLegible(inicio, fin, idioma) {
  const desde = fechaLegible(inicio, idioma)
  if (!desde) return fechaLegible(fin, idioma)
  if (inicio === fin) return desde
  return `${desde} – ${fin ? fechaLegible(fin, idioma) : TEXTOS[idioma].comunes.hoy}`
}

// Fecha y hora de un registro de Supabase, en la hora de quien mira.
export function momentoLegible(momento, idioma) {
  return new Intl.DateTimeFormat(REGION[idioma], {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(momento))
}
