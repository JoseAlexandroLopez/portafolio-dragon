import { supabase } from './supabase'

// Lecturas del sitio público: solo lo publicado, en el orden del panel.
// Si algo falla lanzan el error, que es lo que espera React Query.
// Los componentes no usan este archivo: usan los hooks de useDatos.js.

// La base de datos ya esconde los borradores a las visitas, pero no a ti cuando
// tienes la sesión abierta. Con este filtro ves lo mismo que los demás.
function publicado(tabla, columnas = '*') {
  return supabase.from(tabla).select(columnas).eq('publicado', true)
}

function enOrden(consulta) {
  return consulta.order('orden').order('created_at')
}

// retry(false): los reintentos los maneja React Query, no Supabase.
async function pedir(consulta) {
  const { data, error } = await consulta.retry(false)
  if (error) throw error
  return data
}

// Los destacados van primero.
export function leerProyectos() {
  const destacados = { ascending: false }
  return pedir(enOrden(publicado('proyectos').order('destacado', destacados)))
}

// null si no existe o no está publicado.
export function leerProyecto(slug) {
  return pedir(publicado('proyectos').eq('slug', slug).maybeSingle())
}

// Cada una trae su proyecto relacionado, o null si no tiene o no está publicado.
export function leerHabilidades() {
  const columnas = '*, proyecto:proyectos(slug, titulo_es, titulo_en)'
  return pedir(
    enOrden(publicado('habilidades', columnas)).eq('proyecto.publicado', true),
  )
}

export function leerTrayectoria() {
  return pedir(enOrden(publicado('trayectoria')))
}

export function leerCertificados() {
  return pedir(enOrden(publicado('certificados')))
}

// "lugar" es una clave de LUGARES_FOTO: 'inicio', 'sobre_mi' o 'hobbies'.
export function leerFotos(lugar) {
  return pedir(enOrden(publicado('fotos').eq('lugar', lugar)))
}

export function leerObras() {
  return pedir(enOrden(publicado('obras')))
}

export function leerVideos() {
  return pedir(enOrden(publicado('videos')))
}

export function leerHobbies() {
  return pedir(enOrden(publicado('hobbies')))
}

// Una sola fila (o null): CV, disponibilidad y redes.
export function leerAjustes() {
  return pedir(publicado('ajustes').limit(1).maybeSingle())
}
