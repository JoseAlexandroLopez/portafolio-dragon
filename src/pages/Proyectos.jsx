import { lazy, Suspense } from 'react'
import Esqueleto from '../components/estados/Esqueleto'
import PaginaSeccion from '../components/PaginaSeccion'
import { useTextos } from '../lib/useIdioma'

// Se descarga aparte: trae Supabase y Motion completo, que pesan.
const Expedientes = lazy(() => import('../components/proyectos/Expedientes'))

function Proyectos() {
  return (
    <PaginaSeccion id="proyectos">
      <p className="max-w-2xl text-lg">{useTextos().proyectos.intro}</p>
      <Suspense fallback={<Esqueleto seccion="proyectos" />}>
        <Expedientes />
      </Suspense>
    </PaginaSeccion>
  )
}

export default Proyectos
