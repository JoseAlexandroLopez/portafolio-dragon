import { usePestana } from '../lib/usePestana'
import Bloque from './Bloque'

// Primer bloque de cada página. También cambia el título de la pestaña y la
// descripción que leen los buscadores.
function Pagina({
  titulo,
  pestana = `${titulo} · Alexandro López`,
  descripcion,
  ...props
}) {
  usePestana(pestana, descripcion)

  return <Bloque titulo={titulo} {...props} />
}

export default Pagina
