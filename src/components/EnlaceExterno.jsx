import { useTextos } from '../lib/useIdioma'
import Boton from './Boton'

// Botón que abre un enlace en otra pestaña.
function EnlaceExterno({ href, variante, children }) {
  return (
    <Boton href={href} variante={variante} target="_blank" rel="noreferrer">
      {children} <span aria-hidden="true">↗</span>
      <span className="sr-only">{useTextos().comunes.pestana}</span>
    </Boton>
  )
}

export default EnlaceExterno
