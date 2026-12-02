import { lazy, Suspense } from 'react'
import Esqueleto from '../components/estados/Esqueleto'
import PaginaSeccion from '../components/PaginaSeccion'
import { useIdioma } from '../lib/useIdioma'

// Se descarga aparte: trae Supabase y Motion, que pesan.
const Expedientes = lazy(() => import('../components/proyectos/Expedientes'))

const INTRO = {
  es: 'Cada proyecto es un caso resuelto: el problema, cómo lo enfrenté y qué cambió. Gira la baraja para abrir otro expediente.',
  en: 'Each project is a solved case: the problem, how I faced it and what changed. Spin the deck to open another case file.',
}

function Proyectos() {
  return (
    <PaginaSeccion id="proyectos">
      <p className="max-w-2xl text-lg">{INTRO[useIdioma()]}</p>
      <Suspense fallback={<Esqueleto seccion="proyectos" />}>
        <Expedientes />
      </Suspense>
    </PaginaSeccion>
  )
}

export default Proyectos
