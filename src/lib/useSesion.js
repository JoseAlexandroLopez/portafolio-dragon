import { useEffect, useState } from 'react'
import { supabase } from './supabase'

// Dice quién está entrando. "estado" puede ser:
// 'cargando' | 'sin-sesion' | 'sin-permiso' | 'error' | 'admin'
// El permiso lo decide la base de datos con es_admin(), no el navegador.
export function useSesion() {
  const [usuarioId, setUsuarioId] = useState(undefined) // undefined: aún no se sabe
  const [permiso, setPermiso] = useState(null)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_evento, sesion) => {
      setUsuarioId(sesion?.user.id ?? null)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!usuarioId) return
    let vigente = true

    supabase.rpc('es_admin').then(({ data, error }) => {
      if (!vigente) return
      const estado = error ? 'error' : data === true ? 'admin' : 'sin-permiso'
      setPermiso({ usuarioId, estado })
    })

    return () => {
      vigente = false
    }
  }, [usuarioId, intento])

  function reintentar() {
    setPermiso(null)
    setIntento((n) => n + 1)
  }

  let estado = 'cargando'
  if (usuarioId === null) estado = 'sin-sesion'
  else if (usuarioId && permiso?.usuarioId === usuarioId) estado = permiso.estado

  return { estado, reintentar }
}
