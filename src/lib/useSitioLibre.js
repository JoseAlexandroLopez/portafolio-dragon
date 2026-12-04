import { useLayoutEffect, useRef } from 'react'

// Lo que se puede tocar, menos lo que solo existe para lectores de pantalla.
const TOCABLES =
  ':is(a[href], button, input, select, textarea, summary, label, canvas, .touch-none):not(.sr-only, .sr-only *)'
const MARGEN = 8
const JUSTO = 2 // si no entra con margen
const ANCHOS = ['', '12rem'] // el normal y, si no hay hueco, uno angosto
const MS_REVISAR = 250

function seVe(elemento) {
  return elemento.checkVisibility?.({ visibilityProperty: true }) ?? true
}

function estorbosEn(zona, desde) {
  return [...document.querySelectorAll(TOCABLES)]
    .map((elemento) => [elemento, elemento.getBoundingClientRect()])
    .filter(
      ([elemento, r]) =>
        r.width > 0 &&
        r.height > 0 &&
        r.bottom > desde &&
        r.top < window.innerHeight &&
        r.left < zona.right &&
        r.right > zona.left &&
        seVe(elemento),
    )
    .map(([, r]) => r)
}

// Cuánto se enciman dos tramos de una misma línea.
const encima = (a1, a2, b1, b2) => Math.max(0, Math.min(a2, b2) - Math.max(a1, b1))

// Dónde va el aviso para no tapar nada que se pueda tocar: { y, lado, menos }
// "menos" es lo que tapa: 0 si está libre. "zona" es la caja, "desde" es lo más
// arriba que puede ir y "actual" es el sitio que ocupa: si sigue libre, se queda.
function buscarSitio({ ancho, alto, zona, desde, actual }) {
  const estorbos = estorbosEn(zona, desde)
  const izquierda = {
    center: (zona.left + zona.right - ancho) / 2,
    'flex-start': zona.left,
    'flex-end': zona.right - ancho,
  }

  // Parte que queda tapada de cada cosa: rozar una tarjeta es menos grave que
  // cubrir un botón entero.
  function tapado({ y, lado }) {
    const x = izquierda[lado]
    return estorbos.reduce(
      (suma, r) =>
        suma +
        (encima(r.left, r.right, x, x + ancho) *
          encima(r.top, r.bottom, y, y + alto)) /
          (r.width * r.height),
      0,
    )
  }

  const ultimo = window.innerHeight - alto - MARGEN
  const alturas = [
    desde,
    ...estorbos.flatMap((r) => [r.bottom + MARGEN, r.bottom + JUSTO]),
  ]
    .filter((y) => y >= desde && y <= ultimo)
    .sort((a, b) => a - b)
  const sitios = alturas.flatMap((y) =>
    Object.keys(izquierda).map((lado) => ({ y, lado })),
  )
  const sirveActual = actual && actual.y >= desde && actual.y <= ultimo
  if (sirveActual && tapado(actual) === 0) return { ...actual, menos: 0 }

  // El primero libre; si no hay, el que menos tapa.
  let mejor = { y: desde, lado: 'center' }
  let menos = tapado(mejor)
  for (const sitio of sitios) {
    if (menos === 0) break
    const parte = tapado(sitio)
    if (parte < menos) {
      mejor = sitio
      menos = parte
    }
  }
  return { ...mejor, menos }
}

// const caja = useSitioLibre(visible)
// Mientras se ve, acomoda el contenido de una caja fija en un sitio libre de
// botones, debajo del encabezado. Se revisa cada tanto, porque la página se mueve
// por debajo. Si la caja no es fija (en pantallas grandes), no hace nada.
export function useSitioLibre(visible) {
  const caja = useRef(null)

  useLayoutEffect(() => {
    if (!visible) return
    const { current } = caja
    let actual = null

    function acomodar() {
      const aviso = current.firstElementChild
      if (!aviso) return
      if (getComputedStyle(current).position !== 'fixed') {
        aviso.style.maxWidth = ''
        limpiar()
        return
      }
      const encabezado = current.closest('header').getBoundingClientRect()
      // En pantallas muy bajas el encabezado no es fijo y puede haber salido.
      const bottom = Math.max(0, encabezado.bottom)
      const opciones = []
      for (const ancho of ANCHOS) {
        aviso.style.maxWidth = ancho
        const sitio = buscarSitio({
          ancho: aviso.offsetWidth,
          alto: aviso.offsetHeight,
          zona: current.getBoundingClientRect(),
          desde: bottom + MARGEN,
          actual: actual?.ancho === ancho ? actual : null,
        })
        opciones.push({ ...sitio, ancho })
        if (sitio.menos === 0) break
      }
      actual = opciones.reduce((a, b) => (b.menos < a.menos ? b : a))
      aviso.style.maxWidth = actual.ancho
      current.style.top = `${actual.y}px`
      current.style.justifyContent = actual.lado
    }

    function limpiar() {
      actual = null
      current.style.top = ''
      current.style.justifyContent = ''
    }

    acomodar()
    const reloj = setInterval(acomodar, MS_REVISAR)
    return () => {
      clearInterval(reloj)
      limpiar()
    }
  }, [visible])

  return caja
}
