import { useLayoutEffect } from 'react'

let anterior = null

// Si lo que tenía el foco se fue con la página anterior, lo recibe el contenido de la
// nueva: así el teclado no vuelve a empezar desde arriba. El menú conserva el suyo.
export function useFocoDePagina(pathname) {
  useLayoutEffect(() => {
    const cambio = anterior !== null && anterior !== pathname
    anterior = pathname
    if (cambio && document.activeElement === document.body) {
      document.getElementById('contenido')?.focus({ preventScroll: true })
    }
  }, [pathname])
}
