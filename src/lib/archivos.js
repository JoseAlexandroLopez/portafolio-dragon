import comprimirImagen from 'browser-image-compression'
// Copia local de la librería. Sin esto, la descarga de un servidor externo.
import urlLibreria from 'browser-image-compression/dist/browser-image-compression.js?url'
import { supabase } from './supabase'
import { aSlug } from './texto'
import { separarRuta } from './urlArchivo'

export const RUTA_CV = 'cv/cv.pdf'

// Intenta borrar y no avisa si falla: solo quedaría un archivo sin usar.
export async function borrarArchivos(rutas) {
  for (const ruta of rutas) {
    const { bucket, archivo } = separarRuta(ruta)
    await supabase.storage.from(bucket).remove([archivo])
  }
}

// "tipo" es una clave de ERRORES_SUBIDA (src/data/textosPanel.js).
class ErrorDeSubida extends Error {
  constructor(tipo) {
    super(tipo)
    this.tipo = tipo
  }
}

async function comprimir(archivo, alAvanzar) {
  let imagen
  try {
    imagen = await comprimirImagen(archivo, {
      maxWidthOrHeight: 1920,
      maxSizeMB: 0.6,
      fileType: 'image/webp',
      useWebWorker: true,
      libURL: new URL(urlLibreria, window.location.href).href,
      onProgress: alAvanzar,
    })
  } catch {
    throw new ErrorDeSubida('imagen')
  }
  // Safari no sabe crear WebP y devuelve otro formato sin avisar.
  if (imagen.type !== 'image/webp') throw new ErrorDeSubida('webp')
  return imagen
}

// Supabase a veces responde 400 y pone el código verdadero en el cuerpo.
function tipoDeFallo({ status, responseText }) {
  let estado = status
  try {
    estado = Number(JSON.parse(responseText).statusCode) || status
  } catch {
    // Sin cuerpo legible, queda el código de la respuesta.
  }
  if (estado === 401 || estado === 403) return 'permiso'
  if (estado === 413) return 'tamano'
  return 'subida'
}

// supabase-js no informa el progreso, por eso se sube con XMLHttpRequest.
async function enviar(ruta, archivo, alAvanzar, { reemplazar = false } = {}) {
  const { data } = await supabase.auth.getSession()
  if (!data.session) throw new ErrorDeSubida('permiso')

  const base = import.meta.env.VITE_SUPABASE_URL.replace(/\/+$/, '')
  // Los archivos con nombre único no cambian; el que se reemplaza no debe guardarse mucho.
  const cache = reemplazar ? 'max-age=60' : 'max-age=31536000'
  const cabeceras = {
    apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
    Authorization: `Bearer ${data.session.access_token}`,
    'Content-Type': archivo.type,
    'Cache-Control': cache,
    ...(reemplazar && { 'x-upsert': 'true' }),
  }

  return new Promise((resolver, rechazar) => {
    const pedido = new XMLHttpRequest()
    pedido.open('POST', `${base}/storage/v1/object/${ruta}`)
    for (const [nombre, valor] of Object.entries(cabeceras)) {
      pedido.setRequestHeader(nombre, valor)
    }
    pedido.upload.onprogress = (e) => {
      if (e.lengthComputable) alAvanzar(Math.round((e.loaded / e.total) * 100))
    }
    pedido.onerror = () => rechazar(new ErrorDeSubida('conexion'))
    pedido.onload = () =>
      pedido.status < 300
        ? resolver()
        : rechazar(new ErrorDeSubida(tipoDeFallo(pedido)))
    pedido.send(archivo)
  })
}

// El final al azar evita que dos archivos con el mismo nombre choquen.
function rutaNueva(carpeta, archivo, extension) {
  const nombre = aSlug(archivo.name.replace(/\.[^.]+$/, '')) || 'archivo'
  return `${carpeta}/${nombre}-${crypto.randomUUID().slice(0, 8)}.${extension}`
}

// Comprime (mitad del progreso) y sube (la otra mitad). Devuelve la ruta guardada.
export async function subirImagen(archivo, carpeta, alAvanzar) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(archivo.type)) {
    throw new ErrorDeSubida('formato')
  }

  const imagen = await comprimir(archivo, (p) => alAvanzar(Math.round(p / 2)))
  const ruta = rutaNueva(carpeta, archivo, 'webp')
  await enviar(ruta, imagen, (p) => alAvanzar(Math.round(50 + p / 2)))
  return ruta
}

// Mira el comienzo del archivo: el nombre o el tipo pueden mentir.
async function revisarPdf(archivo, maxMB) {
  const inicio = await archivo.slice(0, 5).text()
  if (archivo.type !== 'application/pdf' || inicio !== '%PDF-') {
    throw new ErrorDeSubida('pdf')
  }
  if (archivo.size > maxMB * 1024 * 1024) throw new ErrorDeSubida('tamano')
}

// Los límites son los mismos de los buckets en 001_esquema.sql.
export async function subirPdf(archivo, carpeta, alAvanzar) {
  await revisarPdf(archivo, 10)
  const ruta = rutaNueva(carpeta, archivo, 'pdf')
  await enviar(ruta, archivo, alAvanzar)
  return ruta
}

export function revisarCv(archivo) {
  return revisarPdf(archivo, 5)
}

// Siempre queda en cv/cv.pdf: reemplaza al anterior.
export function subirCv(archivo, alAvanzar) {
  return enviar(RUTA_CV, archivo, alAvanzar, { reemplazar: true })
}
