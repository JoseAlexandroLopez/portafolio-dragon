import { useRef, useState } from 'react'

const UMBRAL = 50 // px que hay que deslizar para que cuente
const TOQUE = 8 // menos que esto es un toque

// Deslizar de lado con el dedo o el mouse:
//   const { movido, gestos } = useDeslizar((pasos) => ...)
//   <div className="touch-pan-y" {...gestos}>
// "movido" son los px que se lleva deslizado, o null. "pasos" es 1 hacia la
// izquierda y -1 hacia la derecha. Un toque sigue siendo un clic.
export function useDeslizar(alDeslizar) {
  const inicio = useRef(null)
  const deslizo = useRef(false)
  const [movido, setMovido] = useState(null)

  function terminar() {
    inicio.current = null
    setMovido(null)
  }

  return {
    movido,
    gestos: {
      onPointerDown: ({ isPrimary, button, clientX }) => {
        if (!isPrimary) return
        deslizo.current = false
        inicio.current = button === 0 ? clientX : null
      },
      onPointerMove: ({ isPrimary, clientX, currentTarget, pointerId }) => {
        if (!isPrimary || inicio.current === null) return
        const x = clientX - inicio.current
        if (!deslizo.current) {
          if (Math.abs(x) < TOQUE) return
          deslizo.current = true
          currentTarget.setPointerCapture(pointerId)
        }
        setMovido(x)
      },
      onPointerUp: ({ isPrimary, clientX }) => {
        if (!isPrimary || inicio.current === null) return
        const x = clientX - inicio.current
        terminar()
        if (Math.abs(x) >= UMBRAL) alDeslizar(x < 0 ? 1 : -1)
      },
      // El dedo fue hacia arriba o abajo: se mueve la página.
      onPointerCancel: terminar,
      // Al soltar después de deslizar llega un clic que no cuenta.
      // Con detail 0 es del teclado o de un lector de pantalla: ese sí.
      onClickCapture: (evento) => {
        if (!deslizo.current || evento.detail === 0) return
        evento.preventDefault()
        evento.stopPropagation()
        deslizo.current = false
      },
    },
  }
}
