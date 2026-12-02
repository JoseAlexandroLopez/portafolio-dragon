import { Link } from 'react-router'
import { CV_URL } from '../data/enlaces'
import { IDIOMA, SECCIONES } from '../data/secciones'
import Boton from './Boton'

const TEXTOS = {
  es: {
    inicio: 'Alexandro López, ir al inicio',
    idioma: 'Idioma',
    cv: 'Descargar CV',
  },
  en: {
    inicio: 'Alexandro López, go to home',
    idioma: 'Language',
    cv: 'Download CV',
  },
}

// Solo visual por ahora: resalta el idioma activo, pero no lo cambia.
function SelectorIdioma() {
  return (
    <div role="group" aria-label={TEXTOS[IDIOMA].idioma} className="flex">
      {['es', 'en'].map((idioma) => {
        const activo = idioma === IDIOMA
        return (
          <button
            key={idioma}
            type="button"
            aria-pressed={activo}
            aria-disabled={!activo}
            className={`size-11 rounded-lg text-sm font-semibold ${
              activo
                ? 'text-oro underline decoration-2 underline-offset-8'
                : 'text-niebla'
            }`}
          >
            {idioma.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}

// Si todavía no hay PDF, el botón sale apagado.
function BotonCv() {
  const texto = TEXTOS[IDIOMA].cv
  const destino = CV_URL ? { href: CV_URL, download: true } : { disabled: true }

  return (
    <Boton
      variante="secundario"
      aria-label={texto}
      className="px-3 sm:px-6"
      {...destino}
    >
      <span className="sm:hidden">CV</span>
      <span className="hidden sm:inline">{texto}</span>
    </Boton>
  )
}

function Encabezado() {
  return (
    <header className="sticky top-0 z-20 flex h-19 items-center justify-between gap-3 border-b border-linea bg-sumi px-4 sm:px-6">
      <Link to={SECCIONES.inicio.ruta} className="shrink-0">
        <img
          src="/marca/imagotipo-horizontal-oscuro.svg"
          alt={TEXTOS[IDIOMA].inicio}
          width="160"
          height="60"
          className="h-auto w-40"
        />
      </Link>
      <div className="flex items-center gap-2 sm:gap-4">
        <SelectorIdioma />
        <BotonCv />
      </div>
    </header>
  )
}

export default Encabezado
