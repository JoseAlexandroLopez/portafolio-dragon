import { supabase } from './supabase'

// Las rutas se guardan completas: {bucket}/{tabla}/{id}/{nombre}.webp
export function separarRuta(ruta) {
  const [bucket, ...resto] = ruta.split('/')
  return { bucket, archivo: resto.join('/') }
}

export function urlArchivo(ruta) {
  if (!ruta) return null
  const { bucket, archivo } = separarRuta(ruta)
  return supabase.storage.from(bucket).getPublicUrl(archivo).data.publicUrl
}
