import { z } from 'zod'
import { INTERESES } from '../data/contacto'

// Los mismos límites que la tabla mensajes (001_esquema.sql).
export const MAXIMOS = { nombre: 120, correo: 254, mensaje: 4000 }

// Los errores son claves: la carta las traduce al idioma activo.
const obligatorio = (campo) =>
  z.string().trim().min(1, 'falta').max(MAXIMOS[campo], 'largo')

export const esquemaMensaje = z.object({
  nombre: obligatorio('nombre'),
  correo: obligatorio('correo').pipe(z.email('formato')),
  interes: z.enum(Object.keys(INTERESES)).nullable().catch(null),
  mensaje: obligatorio('mensaje'),
  trampa: z.string(),
})
