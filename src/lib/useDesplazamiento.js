import { useEffect, useLayoutEffect, useRef } from 'react'
import { desplazarA } from './desplazar'

const CLAVE = 'dragon-posiciones'
const GESTOS = ['wheel', 'touchstart', 'pointerdown', 'keydown']
const MS_VIGILAR = 10000

// Altura en la que quedó cada página visitada, para volver a ella con "atrás".
const posiciones = leerPosiciones()

function leerPosiciones() {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE)) ?? {}
  } catch {
    return {}
  }
}

function guardarPosiciones() {
  try {
    sessionStorage.setItem(CLAVE, JSON.stringify(posiciones))
  } catch {
    // Sin almacenamiento, solo se recuerdan hasta recargar.
  }
}

// El navegador devolvería el scroll mientras la página anterior todavía se
// desvanece, y se vería un salto. Por eso lo hace useDesplazamiento.
export function usePosicionesPropias() {
  useEffect(() => {
    history.scrollRestoration = 'manual'
    window.addEventListener('pagehide', guardarPosiciones)
    return () => {
      history.scrollRestoration = 'auto'
      window.removeEventListener('pagehide', guardarPosiciones)
    }
  }, [])
}

// Va a un lugar y se queda en él mientras carga la página, que cambia de alto.
// Se detiene apenas la persona toca algo, y ahí llama a "alSoltar".
// Devuelve cómo detenerlo.
function sostener(lugar, { suave, alSoltar } = {}) {
  const ir = () => desplazarA(lugar, { suave })
  const vigia = new ResizeObserver(ir)
  const limite = setTimeout(detener, MS_VIGILAR)
  const { style } = document.documentElement

  function detener() {
    vigia.disconnect()
    clearTimeout(limite)
    style.overflowAnchor = ''
    GESTOS.forEach((gesto) => window.removeEventListener(gesto, detener))
    alSoltar?.()
  }

  // Sin el ajuste del navegador, que la correría unos píxeles.
  style.overflowAnchor = 'none'
  ir()
  vigia.observe(document.body)
  GESTOS.forEach((gesto) =>
    window.addEventListener(gesto, detener, { passive: true }),
  )
  return detener
}

// Al llegar a una página sube al inicio; con "atrás" vuelve a donde estaba. Si la
// dirección lleva #ancla, va a esa sección: suave si ya estaba en esa página.
// Va en la página que entra, para no mover la que todavía se desvanece.
export function useDesplazamiento({ hash, key, pathname }, tipo) {
  const anterior = useRef(null)

  useLayoutEffect(() => {
    const clave = key + pathname
    const guardada = posiciones[clave]
    const suave = tipo !== 'POP' && anterior.current === pathname
    anterior.current = pathname

    // Al volver, la página puede ser más corta mientras carga: esa altura
    // recortada no se anota.
    let volviendo = false
    const anotar = () => {
      if (!volviendo) posiciones[clave] = window.scrollY
    }
    window.addEventListener('scroll', anotar, { passive: true })

    let detener
    const seccion = hash && document.getElementById(hash.slice(1))
    if (seccion) {
      detener = sostener(seccion, { suave })
      seccion.focus({ preventScroll: true })
    } else if (tipo !== 'POP') {
      desplazarA(0, { suave })
    } else if (guardada !== undefined) {
      volviendo = true
      detener = sostener(guardada, {
        alSoltar: () => {
          volviendo = false
        },
      })
    }

    return () => {
      window.removeEventListener('scroll', anotar)
      detener?.()
    }
  }, [hash, key, pathname, tipo])
}
