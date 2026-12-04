import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { usarLenis } from './desplazar'

const ACCIONES = ['keydown', 'pointerdown']

// Enciende Lenis. Devuelve cómo apagarlo.
export function encenderScrollSuave() {
  const lenis = new Lenis({
    // Avanza solo, cuadro por cuadro.
    autoRaf: true,
    // Las zonas con scroll propio (carruseles, textos largos) siguen igual.
    allowNestedScroll: true,
    // Con una ventana abierta, la página de atrás se detiene.
    autoToggle: true,
    prevent: (nodo) => nodo.nodeName === 'DIALOG',
    stopInertiaOnNavigate: true,
  })
  // Tocar una tecla o hacer clic corta la inercia: si no, Lenis ignoraría teclas
  // como Inicio o Fin mientras se desliza.
  const alActuar = () => lenis.reset()

  // "true": va antes que la página, para no cortar lo que esa tecla empiece.
  ACCIONES.forEach((accion) => window.addEventListener(accion, alActuar, true))
  usarLenis(lenis)

  return () => {
    usarLenis(null)
    ACCIONES.forEach((accion) =>
      window.removeEventListener(accion, alActuar, true),
    )
    lenis.destroy()
  }
}
