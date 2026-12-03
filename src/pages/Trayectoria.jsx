import { lazy, Suspense } from 'react'
import Certificados from '../components/Certificados'
import PaginaSeccion from '../components/PaginaSeccion'
import CaminoCargando from '../components/trayectoria/CaminoCargando'
import { useIdioma } from '../lib/useIdioma'

// Se descarga aparte: trae Supabase, que pesa, y la página no debe esperarlo.
const Etapas = lazy(() => import('../components/trayectoria/Etapas'))

const INTRO = {
  es: 'Avanza por las montañas: cada sol marca una etapa. Arrastra hacia los lados o usa las flechas.',
  en: 'Walk through the mountains: each sun marks a stage. Drag sideways or use the arrows.',
}

function Trayectoria() {
  return (
    <>
      <PaginaSeccion id="trayectoria" chico>
        <p className="max-w-2xl text-lg motion-reduce:hidden">
          {INTRO[useIdioma()]}
        </p>
        <Suspense fallback={<CaminoCargando />}>
          <Etapas />
        </Suspense>
      </PaginaSeccion>
      <Certificados />
    </>
  )
}

export default Trayectoria
