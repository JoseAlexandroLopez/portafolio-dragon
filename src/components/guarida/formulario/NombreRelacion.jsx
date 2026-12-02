import { enIdioma } from '../../../lib/enIdioma'
import { useFilas } from '../../../lib/useFilas'

// Nombre de una fila de otra tabla, para las vistas previas.
function NombreRelacion({ tabla, id, campo, idioma }) {
  const { filas } = useFilas(tabla)
  const fila = filas.find((f) => f.id === id)
  return fila ? enIdioma(fila, campo, idioma) : '…'
}

export default NombreRelacion
