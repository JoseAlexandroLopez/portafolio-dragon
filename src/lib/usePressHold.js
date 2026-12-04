import { useEffect, useRef, useState } from 'react'

const VACIADO = 2 // al soltar se vacía el doble de rápido
const MAX_CUADRO = 100 // ms: si el navegador se traba, no se llena de golpe
const TECLAS = [' ', 'Enter']
const TOQUES = 4 // con el teclado también se llena con toques

// Mantener presionado un botón hasta que se llene:
//   const { progreso, gestos } = usePressHold(1200, alTerminar)
//   <button {...gestos}>
// "progreso" va de 0 a 1. Lleno, un toque nuevo lo vuelve a 0.
// Funciona con mouse, con el dedo y manteniendo Espacio o Enter. Con el teclado no se
// vacía al soltar: quien no puede mantener la tecla lo llena con varios toques.
export function usePressHold(ms, onDone) {
  const [progreso, setProgreso] = useState(0)
  const valor = useRef(0)
  const cuadro = useRef(0)
  const porTecla = useRef(false)
  const desde = useRef(0) // cuánto llevaba al presionar la tecla
  // Evita que el click que llega al soltar lo vacíe en el mismo gesto.
  const justWoke = useRef(false)

  useEffect(() => () => cancelAnimationFrame(cuadro.current), [])

  function poner(nuevo) {
    valor.current = nuevo
    setProgreso(nuevo)
  }

  function terminar() {
    cancelAnimationFrame(cuadro.current)
    poner(1)
    onDone()
  }

  // velocidad: 1 llena en "ms"; negativa, vacía.
  function animar(velocidad) {
    let antes = performance.now()

    function paso(ahora) {
      const lapso = Math.min(Math.max(ahora - antes, 0), MAX_CUADRO)
      antes = ahora
      const nuevo = valor.current + (velocidad * lapso) / ms
      if (nuevo >= 1) {
        justWoke.current = true
        terminar()
        return
      }
      poner(Math.max(nuevo, 0))
      if (nuevo > 0 || velocidad > 0) {
        cuadro.current = requestAnimationFrame(paso)
      }
    }

    cancelAnimationFrame(cuadro.current)
    cuadro.current = requestAnimationFrame(paso)
  }

  function presionar() {
    justWoke.current = false
    if (valor.current < 1) animar(1)
  }

  function soltar() {
    if (valor.current < 1) animar(-VACIADO)
  }

  function alPresionarTecla(evento) {
    if (!TECLAS.includes(evento.key)) return
    // Al mantener la tecla, el navegador la repite: cada repetición sería un click.
    if (evento.repeat) {
      evento.preventDefault()
      return
    }
    porTecla.current = valor.current < 1
    if (porTecla.current) evento.preventDefault()
    desde.current = valor.current
    presionar()
  }

  function alSoltarTecla(evento) {
    if (!TECLAS.includes(evento.key)) return
    if (!porTecla.current) return
    evento.preventDefault()
    porTecla.current = false
    justWoke.current = false
    if (valor.current === 1) return
    cancelAnimationFrame(cuadro.current)
    const nuevo = Math.max(valor.current, desde.current + 1 / TOQUES)
    if (nuevo < 1) poner(nuevo)
    else terminar()
  }

  function alHacerClick(evento) {
    if (justWoke.current) justWoke.current = false
    else if (valor.current === 1) poner(0)
    // Un lector de pantalla no puede mantener presionado: su click (detail 0) lo llena.
    else if (evento.detail === 0) terminar()
  }

  return {
    progreso,
    gestos: {
      onPointerDown: (evento) => {
        if (evento.isPrimary && evento.button === 0) presionar()
      },
      onPointerUp: soltar,
      onPointerLeave: soltar,
      onPointerCancel: soltar,
      onBlur: soltar,
      onKeyDown: alPresionarTecla,
      onKeyUp: alSoltarTecla,
      onClick: alHacerClick,
      // El toque largo no debe abrir el menú del navegador.
      onContextMenu: (evento) => evento.preventDefault(),
    },
  }
}
