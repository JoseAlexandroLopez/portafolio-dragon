import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import { contarSinLeer } from '../../lib/conteos'
import { desplazarA } from '../../lib/desplazar'
import { useFocoDePagina } from '../../lib/useFocoDePagina'
import AnuncioPagina from '../AnuncioPagina'
import SaltarAlContenido from '../SaltarAlContenido'
import BarraLateral from './BarraLateral'

// Barra lateral + página. Las páginas reciben { sinLeer, recargarSinLeer } con useOutletContext().
// "sinLeer" es undefined mientras carga y null si falla.
function LayoutGuarida() {
  const { pathname } = useLocation()
  const [sinLeer, setSinLeer] = useState(undefined)
  useFocoDePagina(pathname)

  const recargarSinLeer = useCallback(() => {
    contarSinLeer().then(setSinLeer)
  }, [])

  // En cada cambio de página: vuelve arriba y actualiza los mensajes sin leer.
  useEffect(() => {
    desplazarA(0)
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
      <AnuncioPagina />
    </div>
  )
}

export default LayoutGuarida
