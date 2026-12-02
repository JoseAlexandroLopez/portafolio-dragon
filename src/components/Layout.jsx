import { Suspense, useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import ColumnaDragon from './ColumnaDragon'
import Encabezado from './Encabezado'
import SaltarAlContenido from './SaltarAlContenido'

// Al cambiar de página sube al inicio. Si la dirección lleva #ancla, va a esa sección.
function useDesplazamiento() {
  const { hash, key, pathname } = useLocation()
  const tipo = useNavigationType()

  useEffect(() => {
    const destino = hash && document.getElementById(hash.slice(1))
    if (destino) {
      destino.scrollIntoView()
      destino.focus({ preventScroll: true })
    } else if (tipo !== 'POP') {
      window.scrollTo(0, 0)
    }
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
