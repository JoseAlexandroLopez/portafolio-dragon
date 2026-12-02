import { supabase } from './supabase'

// Cuenta filas sin descargarlas. Devuelve null si falla:
// Supabase puede no avisar del error, pero entonces "count" llega vacío.
async function leer(consulta) {
  const { count, error } = await consulta
  return error ? null : count
}

function base(tabla) {
  return supabase.from(tabla).select('*', { count: 'exact', head: true })
}

export function contarFilas(tabla) {
  return leer(base(tabla))
}

export function contarSinLeer() {
  return leer(base('mensajes').eq('leido', false))
}
