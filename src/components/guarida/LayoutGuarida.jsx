import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { contarSinLeer } from '../../lib/conteos'
import SaltarAlContenido from '../SaltarAlContenido'
import BarraLateral from './BarraLateral'

// Barra lateral + página. Las páginas reciben { sinLeer, recargarSinLeer } con useOutletContext().
// "sinLeer" es undefined mientras carga y null si falla.
function LayoutGuarida() {
  const { pathname } = useLocation()
  const [sinLeer, setSinLeer] = useState(undefined)

  const recargarSinLeer = useCallback(() => {
    contarSinLeer().then(setSinLeer)
  }, [])

  // En cada cambio de página: vuelve arriba y actualiza los mensajes sin leer.
  useEffect(() => {
    window.scrollTo(0, 0)
    recargarSinLeer()
  }, [pathname, recargarSinLeer])

  return (
    <div className="min-h-svh lg:flex">
      <SaltarAlContenido />
      <BarraLateral sinLeer={sinLeer} />
      <main
        id="contenido"
        tabIndex={-1}
        className="min-w-0 flex-1 px-6 pt-7 pb-12 outline-none! lg:px-9"
      >
        <Outlet context={{ sinLeer, recargarSinLeer }} />
      </main>
    </div>
  )
}

export default LayoutGuarida
