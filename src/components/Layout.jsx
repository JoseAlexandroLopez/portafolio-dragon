import { Suspense, useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import ColumnaDragon from './ColumnaDragon'
import Encabezado from './Encabezado'
import SaltarAlContenido from './SaltarAlContenido'

const GESTOS = ['wheel', 'touchstart', 'pointerdown', 'keydown']
const MS_VIGILAR = 10000

// Lleva a una sección y se queda en ella mientras carga lo de arriba, que cambia
// de alto. Se detiene apenas la persona toca algo. Devuelve cómo detenerlo.
function irASeccion(destino) {
  const vigia = new ResizeObserver(() => destino.scrollIntoView())
  const limite = setTimeout(detener, MS_VIGILAR)

  function detener() {
    vigia.disconnect()
    clearTimeout(limite)
    GESTOS.forEach((gesto) => window.removeEventListener(gesto, detener))
  }

  destino.scrollIntoView()
  destino.focus({ preventScroll: true })
  vigia.observe(destino.parentElement)
  GESTOS.forEach((gesto) =>
    window.addEventListener(gesto, detener, { passive: true }),
  )
  return detener
}

// Al cambiar de página sube al inicio. Si la dirección lleva #ancla, va a esa sección.
function useDesplazamiento() {
  const { hash, key, pathname } = useLocation()
  const tipo = useNavigationType()

  useEffect(() => {
    const destino = hash && document.getElementById(hash.slice(1))
    if (destino) return irASeccion(destino)
    if (tipo !== 'POP') window.scrollTo(0, 0)
  }, [hash, key, pathname, tipo])
}

function Layout() {
  useDesplazamiento()

  return (
    <div className="flex min-h-svh flex-col">
      <SaltarAlContenido />
      <Encabezado />
      <ColumnaDragon />
      <main
        id="contenido"
        tabIndex={-1}
        className="flex flex-1 scroll-mt-19 flex-col pb-16 outline-none! md:pb-0 md:pl-20"
      >
        {/* Mientras se descarga una página aparte, queda a la vista la anterior. */}
        <Suspense fallback={<div className="papel flex-1" />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  )
}

export default Layout
