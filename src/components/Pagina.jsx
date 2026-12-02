import { useTituloPestana } from '../lib/useTituloPestana'
import Bloque from './Bloque'

// Primer bloque de cada página. También cambia el título de la pestaña.
function Pagina({
  titulo,
  tituloPestana = `${titulo} · Alexandro López`,
  ...props
}) {
  useTituloPestana(tituloPestana)

  return <Bloque titulo={titulo} {...props} />
}

export default Pagina
