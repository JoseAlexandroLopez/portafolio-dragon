import { INTERESES } from '../data/contacto'
import { supabase } from './supabase'

const MS_LIMITE = 20_000

// Guarda la carta en la tabla mensajes. Devuelve true si se guardó.
// No pide la fila de vuelta: los visitantes pueden enviar, pero no leer.
export async function enviarMensaje({ nombre, correo, interes, mensaje }) {
  const { error } = await supabase
    .from('mensajes')
    .insert({
      nombre,
      correo,
      interes: interes && INTERESES[interes].es,
      mensaje,
    })
    .abortSignal(AbortSignal.timeout(MS_LIMITE))
  return !error
}
