import { supabase } from './supabase'

// Leer y guardar filas de cualquier tabla del panel.
// Todas devuelven { datos } o { error }. "error" es uno de estos textos:
// 'conexion' | 'permiso' | 'falta-tabla' | 'repetido' | 'otro'

function tipoDeError({ code, message }) {
  if (code === '23505') return 'repetido'
  if (code === '42501' || code === 'PGRST301') return 'permiso'
  if (code === '42P01' || code === 'PGRST205') return 'falta-tabla'
  if (!code && /fetch|network/i.test(message ?? '')) return 'conexion'
  return 'otro'
}

function resultado({ data, error }) {
  if (!error) return { datos: data }
  // En los repetidos, Supabase escribe: Key (slug)=(flox) already exists.
  const campo = /\((\w+)\)=/.exec(error.details ?? '')?.[1]
  return { error: tipoDeError(error), campo }
}

export async function listar(tabla) {
  return resultado(
    await supabase.from(tabla).select('*').order('orden').order('created_at'),
  )
}

export async function listarMensajes() {
  return resultado(
    await supabase
      .from('mensajes')
      .select('*')
      .order('created_at', { ascending: false }),
  )
}

// La tabla ajustes tiene una sola fila. Si alguien la borró, se crea otra vez.
export async function leerAjustes() {
  const leida = resultado(
    await supabase.from('ajustes').select('*').limit(1).maybeSingle(),
  )
  return leida.error || leida.datos ? leida : crear('ajustes', {})
}

// { datos: null } significa que no existe.
export async function leer(tabla, id) {
  const { data, error } = await supabase
    .from(tabla)
    .select('*')
    .eq('id', id)
    .maybeSingle()
  // 22P02: el id de la dirección no tiene la forma correcta.
  if (error?.code === '22P02') return { datos: null }
  return resultado({ data, error })
}

export async function crear(tabla, fila) {
  return resultado(await supabase.from(tabla).insert(fila).select().single())
}

// Si no hay permiso, Supabase no cambia nada y tampoco avisa.
// Pedir la fila de vuelta permite notarlo.
export async function actualizar(tabla, id, cambios) {
  const { data, error } = await supabase
    .from(tabla)
    .update(cambios)
    .eq('id', id)
    .select()
  if (!error && data.length === 0) return { error: 'permiso' }
  return resultado({ data: data?.[0], error })
}

// Recibe las filas en su nuevo orden y guarda solo las que cambiaron de lugar.
export async function reordenar(tabla, filas) {
  const cambios = filas
    .map((fila, i) => ({ id: fila.id, antes: fila.orden, orden: i + 1 }))
    .filter(({ antes, orden }) => antes !== orden)

  const resultados = await Promise.all(
    cambios.map(({ id, orden }) => actualizar(tabla, id, { orden })),
  )
  return resultados.find(({ error }) => error) ?? {}
}
