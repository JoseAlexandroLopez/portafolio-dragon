import { useEffect, useRef, useState } from 'react'

// const [ref, vista] = useEnPantalla()
// "vista" pasa a true la primera vez que el elemento entra en pantalla.
// "parte" es cuánto tiene que verse, de 0 a 1.
export function useEnPantalla(parte = 0.2) {
  const ref = useRef(null)
  const [vista, setVista] = useState(false)

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return
        setVista(true)
        observador.disconnect()
      },
      { threshold: parte },
    )
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [parte])

  return [ref, vista]
}
