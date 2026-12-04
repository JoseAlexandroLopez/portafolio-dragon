import { useEffect } from 'react'
import { useMovimientoReducido } from './useMovimientoReducido'

// Scroll suave en toda la web. Se descarga aparte, después de mostrar la página. Con movimiento reducido ni se descarga.
export function useScrollSuave() {
  const reducido = useMovimientoReducido()

  useEffect(() => {
    if (reducido) return
    let apagar
    let cancelado = false

    import('./scrollSuave').then(
      ({ encenderScrollSuave }) => {
        if (!cancelado) apagar = encenderScrollSuave()
      },
      () => {
        // Si no se pudo descargar, queda el scroll normal del navegador.
      },
    )
    return () => {
      cancelado = true
      apagar?.()
    }
  }, [reducido])
}
