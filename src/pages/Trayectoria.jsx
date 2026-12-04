import { lazy, Suspense } from 'react'
import Certificados from '../components/Certificados'
import PaginaSeccion from '../components/PaginaSeccion'
import CaminoCargando from '../components/trayectoria/CaminoCargando'
import { useHayRecorrido } from '../lib/useHayRecorrido'
import { useTextos } from '../lib/useIdioma'

// Se descarga aparte: trae Supabase, que pesa, y la página no debe esperarlo.
const Etapas = lazy(() => import('../components/trayectoria/Etapas'))

function Trayectoria() {
  const t = useTextos().trayectoria
  const hayRecorrido = useHayRecorrido()

  return (
    <>
      <PaginaSeccion id="trayectoria" chico>
        {hayRecorrido && <p className="max-w-2xl text-lg">{t.intro}</p>}
        <Suspense fallback={<CaminoCargando />}>
          <Etapas />
        </Suspense>
      </PaginaSeccion>
      <Certificados />
    </>
  )
}

export default Trayectoria
