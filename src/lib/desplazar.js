// Lenis mientras está encendido. Con movimiento reducido queda en null.
let lenis = null
const oyentes = new Set()

export function usarLenis(nuevo) {
  lenis = nuevo
  lenis?.on('scroll', () => oyentes.forEach((avisar) => avisar()))
}

// Avisa cada vez que Lenis mueve la página. Devuelve cómo dejar de avisar.
export function alDeslizarse(avisar) {
  oyentes.add(avisar)
  return () => oyentes.delete(avisar)
}

// Detiene la inercia y vuelve a medir la página. Sin esto, Lenis seguiría hacia
// donde iba o no pasaría del alto de la página anterior.
function frenar() {
  lenis?.reset()
  lenis?.resize()
}

// "lugar" es una altura en píxeles o un elemento (respeta su scroll-margin).
// Con "suave" se desliza; sin Lenis, siempre salta.
export function desplazarA(lugar, { suave = false } = {}) {
  frenar()
  if (suave && lenis) lenis.scrollTo(lugar)
  else if (typeof lugar === 'number') window.scrollTo(0, lugar)
  else lugar.scrollIntoView()
}
