import { useTrayectoria } from '../../lib/useDatos'
import { useMovimientoReducido } from '../../lib/useMovimientoReducido'
import EstadoError from '../estados/EstadoError'
import EstadoVacio from '../estados/EstadoVacio'
import Camino from './Camino'
import CaminoCargando from './CaminoCargando'
import ListaEtapas from './ListaEtapas'

// Contenido de la página Trayectoria.
function Etapas() {
  const { data, isPending, isLoadingError, refetch } = useTrayectoria()
  const reducido = useMovimientoReducido()

  if (isPending) return <CaminoCargando />
  if (isLoadingError) return <EstadoError alReintentar={refetch} />
  if (data.length === 0) return <EstadoVacio seccion="trayectoria" />
  return reducido ? <ListaEtapas etapas={data} /> : <Camino etapas={data} />
}

export default Etapas
