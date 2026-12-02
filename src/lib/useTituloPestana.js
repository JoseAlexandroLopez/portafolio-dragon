import { useEffect } from 'react'

// Cambia el título de la pestaña del navegador.
export function useTituloPestana(titulo) {
  useEffect(() => {
    document.title = titulo
  }, [titulo])
}
