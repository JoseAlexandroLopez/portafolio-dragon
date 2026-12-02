import EstadoCarga from '../../components/guarida/EstadoCarga'
import Formulario from '../../components/guarida/formulario/Formulario'
import PaginaPanel from '../../components/guarida/PaginaPanel'
import { leerAjustes } from '../../lib/registros'
import { useCarga } from '../../lib/useCarga'
import { ajustes } from './secciones/ajustes'

// Los ajustes son una sola fila: no hay lista, solo el formulario.
function Ajustes({ titulo }) {
  const { datos, error, reintentar } = useCarga(leerAjustes)

  if (!datos) {
    return (
      <PaginaPanel titulo={titulo}>
        <EstadoCarga error={error} reintentar={reintentar} />
      </PaginaPanel>
    )
  }

  return <Formulario seccion={ajustes} fila={datos} titulo={titulo} />
}

export default Ajustes
