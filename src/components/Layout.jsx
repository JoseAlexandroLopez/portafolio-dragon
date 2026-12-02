import { useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import { IDIOMA } from '../data/secciones'
import ColumnaDragon from './ColumnaDragon'
import Encabezado from './Encabezado'

const SALTAR = { es: 'Saltar al contenido', en: 'Skip to content' }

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
      <a
        href="#contenido"
        className="fixed top-4 left-4 z-30 inline-flex min-h-11 -translate-y-24 items-center rounded-lg bg-bermellon px-6 font-titulo font-semibold text-sumi focus:translate-y-0"
      >
        {SALTAR[IDIOMA]}
      </a>
      <Encabezado />
      <ColumnaDragon />
      <main
        id="contenido"
        tabIndex={-1}
        className="flex flex-1 scroll-mt-19 flex-col pb-16 outline-none! md:pb-0 md:pl-20"
      >
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
