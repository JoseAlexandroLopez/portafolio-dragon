import { lazy, Suspense } from 'react'
import { useTrayectoria } from '../../lib/useDatos'
import { useHayRecorrido } from '../../lib/useHayRecorrido'
import EstadoError from '../estados/EstadoError'
import EstadoVacio from '../estados/EstadoVacio'
import CaminoCargando from './CaminoCargando'
import ListaEtapas from './ListaEtapas'

// Se descarga aparte: trae GSAP, y la lista no lo necesita.
const Camino = lazy(() => import('./Camino'))

// Contenido de la página Trayectoria.
function Etapas() {
  const { data, isPending, isLoadingError, refetch } = useTrayectoria()
  const hayRecorrido = useHayRecorrido()

  if (isPending) return <CaminoCargando />
  if (isLoadingError) return <EstadoError alReintentar={refetch} />
  if (data.length === 0) return <EstadoVacio seccion="trayectoria" />
  if (!hayRecorrido) return <ListaEtapas etapas={data} />
  return (
    <Suspense fallback={<CaminoCargando />}>
      <Camino etapas={data} />
    </Suspense>
  )
}

export default Etapas
