import { IDIOMA } from '../../data/idiomaPanel'

const TEXTO = { es: 'Un momento…', en: 'One moment…' }

function Cargando() {
  return (
    <p
      role="status"
      className="flex min-h-svh items-center justify-center p-6 text-xl text-niebla"
    >
      {TEXTO[IDIOMA]}
    </p>
  )
}

export default Cargando
