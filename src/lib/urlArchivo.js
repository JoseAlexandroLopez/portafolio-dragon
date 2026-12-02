import { supabase } from './supabase'

// Las rutas se guardan completas: {bucket}/{tabla}/{id}/{nombre}.webp
export function separarRuta(ruta) {
  const [bucket, ...resto] = ruta.split('/')
  return { bucket, archivo: resto.join('/') }
}

// urlArchivo('portadas', proyecto.portada_path)
// Acepta el path con o sin el bucket al comienzo. Sin path devuelve null.
export function urlArchivo(bucket, path) {
  if (!path) return null
  const inicio = `${bucket}/`
  const archivo = path.startsWith(inicio) ? path.slice(inicio.length) : path
  return supabase.storage.from(bucket).getPublicUrl(archivo).data.publicUrl
}

// Para el panel, donde el mismo campo sirve a varios buckets.
export function urlDeRuta(ruta) {
  return ruta ? urlArchivo(separarRuta(ruta).bucket, ruta) : null
}
