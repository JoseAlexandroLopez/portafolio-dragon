import { useEffect, useEffectEvent } from 'react'

const CODIGO = [
  'arrowup',
  'arrowup',
  'arrowdown',
  'arrowdown',
  'arrowleft',
  'arrowright',
  'arrowleft',
  'arrowright',
  'b',
  'a',
]
const ESCRIBIBLES = 'input, textarea, select, [contenteditable]'
const DESLIZADA = 30 // px: menos que esto es un toque

// "arrowup" si el dedo fue hacia arriba; "toque" si casi no se movió.
function gestoDe(x, y) {
  if (Math.hypot(x, y) < DESLIZADA) return 'toque'
  if (Math.abs(x) > Math.abs(y)) return x > 0 ? 'arrowright' : 'arrowleft'
  return y > 0 ? 'arrowdown' : 'arrowup'
}

// Escucha el código Konami: ↑ ↑ ↓ ↓ ← → ← → B A.
// En una pantalla táctil, se desliza el dedo en cada dirección y las dos letras
// son toques. Solo mira: no frena ni cambia nada de la página.
export function useKonami(alCompletar) {
  const completar = useEffectEvent(alCompletar)

  useEffect(() => {
    let ultimas = []
    let inicio = null // dónde empezó el dedo

    // sirve(esperada, anotada): si lo anotado vale por esa parte del código.
    function anotar(entrada) {
      ultimas = [...ultimas, entrada].slice(-CODIGO.length)
      const listo = CODIGO.every((esperada, i) =>
        ultimas[i] === 'toque' ? esperada.length === 1 : ultimas[i] === esperada,
      )
      if (!listo) return
      ultimas = []
      completar()
    }

    function alPresionar(evento) {
      const { key, target, repeat, ctrlKey, altKey, metaKey } = evento
      // Con una ventana abierta, el aviso no se vería.
      if (!key || repeat || ctrlKey || altKey || metaKey) return
      if (target.closest?.(ESCRIBIBLES) || document.querySelector('dialog[open]')) {
        ultimas = []
        return
      }
      anotar(key.toLowerCase())
    }

    function alPosar({ touches }) {
      inicio = touches.length === 1 ? touches[0] : null
    }

    function alLevantar({ changedTouches, target }) {
      if (!inicio) return
      const { clientX, clientY } = changedTouches[0]
      const gesto = gestoDe(clientX - inicio.clientX, clientY - inicio.clientY)
      inicio = null
      if (document.querySelector('dialog[open]') || target.closest?.(ESCRIBIBLES)) {
        ultimas = []
        return
      }
      anotar(gesto)
    }

    const pasivo = { passive: true }
    window.addEventListener('keydown', alPresionar)
    window.addEventListener('touchstart', alPosar, pasivo)
    window.addEventListener('touchend', alLevantar, pasivo)
    return () => {
      window.removeEventListener('keydown', alPresionar)
      window.removeEventListener('touchstart', alPosar, pasivo)
      window.removeEventListener('touchend', alLevantar, pasivo)
    }
  }, [])
}
