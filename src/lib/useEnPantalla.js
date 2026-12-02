import { useEffect, useRef, useState } from 'react'

// const [ref, vista] = useEnPantalla()
// "vista" pasa a true la primera vez que el elemento entra en pantalla.
export function useEnPantalla() {
  const ref = useRef(null)
  const [vista, setVista] = useState(false)

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return
        setVista(true)
        observador.disconnect()
      },
      { threshold: 0.2 },
    )
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [])

  return [ref, vista]
}
