import { z } from 'zod'
import { IDIOMA } from '../data/idiomaPanel'
import { esFechaValida } from './fechas'

// Reglas de validación que comparten los formularios del panel.

const MENSAJES = {
  es: {
    obligatorio: 'Este campo es obligatorio.',
    largo: (n) => `Usa ${n} caracteres como máximo.`,
    url: 'Escribe una dirección completa, con https://',
    correo: 'Escribe un correo, por ejemplo nombre@dominio.com',
    tiktok: 'Pega un enlace de TikTok, por ejemplo https://www.tiktok.com/@usuario/video/123',
    slug: 'Usa solo minúsculas, números y guiones.',
    opcion: 'Elige una opción.',
    imagen: 'Sube una imagen.',
    fecha: 'Escribe una fecha real: 2021, 2026-11 o 2026-03-10.',
  },
  en: {
    obligatorio: 'This field is required.',
    largo: (n) => `Use ${n} characters at most.`,
    url: 'Type a full address, with https://',
    correo: 'Type an email, for example name@domain.com',
    tiktok: 'Paste a TikTok link, for example https://www.tiktok.com/@user/video/123',
    slug: 'Use only lowercase letters, numbers and hyphens.',
    opcion: 'Choose an option.',
    imagen: 'Upload an image.',
    fecha: 'Type a real date: 2021, 2026-11 or 2026-03-10.',
  },
}
const m = MENSAJES[IDIOMA]

function leerUrl(valor) {
  try {
    const url = new URL(valor)
    return ['http:', 'https:'].includes(url.protocol) ? url : null
  } catch {
    return null
  }
}

export const texto = (max) => z.string().trim().max(max, m.largo(max))

export const textoObligatorio = (max) => texto(max).min(1, m.obligatorio)

// { titulo_es, titulo_en }. El inglés siempre es opcional.
export const bilingue = (nombre, max, { obligatorio = false } = {}) => ({
  [`${nombre}_es`]: obligatorio ? textoObligatorio(max) : texto(max),
  [`${nombre}_en`]: texto(max),
})

export const url = () =>
  texto(500).refine((valor) => !valor || leerUrl(valor), m.url)

export const correo = () => z.union([z.literal(''), z.email(m.correo)])

export const urlTikTok = () =>
  textoObligatorio(500).refine(
    (valor) => !valor || /(^|\.)tiktok\.com$/.test(leerUrl(valor)?.hostname),
    m.tiktok,
  )

export const slug = () =>
  textoObligatorio(60).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, m.slug)

export const opcion = (opciones) =>
  z.enum(Object.keys(opciones), { error: m.opcion })

// El formulario guarda texto; la base de datos espera un número.
export const opcionNumero = (opciones) => opcion(opciones).transform(Number)

export const fecha = () =>
  texto(10).refine((valor) => !valor || esFechaValida(valor), m.fecha)

export const archivo = () => z.string().nullable()

export const imagenObligatoria = () => z.string({ error: m.imagen })
