import { useCallback, useSyncExternalStore } from 'react'

// true mientras se cumple una consulta de medios: useConsulta('(min-width: 48rem)')
export function useConsulta(consulta) {
  const suscribir = useCallback(
    (avisar) => {
      const lista = window.matchMedia(consulta)
      lista.addEventListener('change', avisar)
      return () => lista.removeEventListener('change', avisar)
    },
    [consulta],
  )
  return useSyncExternalStore(
    suscribir,
    () => window.matchMedia(consulta).matches,
  )
}
