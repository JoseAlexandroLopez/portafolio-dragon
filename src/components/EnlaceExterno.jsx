import { useIdioma } from '../lib/useIdioma'
import Boton from './Boton'

const NUEVA = {
  es: '(se abre en otra pestaña)',
  en: '(opens in a new tab)',
}

// Botón que abre un enlace en otra pestaña.
function EnlaceExterno({ href, variante, children }) {
  return (
    <Boton href={href} variante={variante} target="_blank" rel="noreferrer">
      {children} <span aria-hidden="true">↗</span>
      <span className="sr-only">{NUEVA[useIdioma()]}</span>
    </Boton>
  )
}

export default EnlaceExterno
