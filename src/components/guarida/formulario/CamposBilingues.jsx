import { useFormContext } from 'react-hook-form'
import { IDIOMA } from '../../../data/idiomaPanel'
import CampoTexto from './CampoTexto'
import { useFormularioPanel } from './contexto'

const IDIOMAS = { es: 'Español', en: 'English' }

const TEXTOS = {
  es: {
    grupo: 'Idioma de los textos',
    revisar: '(por revisar)',
    ayuda: 'El inglés es opcional. Si lo dejas vacío, se muestra el español.',
  },
  en: {
    grupo: 'Language of the texts',
    revisar: '(needs review)',
    ayuda: 'English is optional. If empty, the Spanish text is shown.',
  },
}

// Pestañas Español | English con los textos de cada idioma.
// "campos": [{ nombre: 'titulo', etiqueta, obligatorio, filas, ancho }].
// "ancho: true" ocupa toda la fila.
function CamposBilingues({ campos }) {
  const t = TEXTOS[IDIOMA]
  const { idioma, setIdioma } = useFormularioPanel()
  const { errors } = useFormContext().formState

  function alPresionar(evento) {
    if (!['ArrowLeft', 'ArrowRight'].includes(evento.key)) return
    evento.preventDefault()
    const otro = idioma === 'es' ? 'en' : 'es'
    setIdioma(otro)
    document.getElementById(`pestana-${otro}`).focus()
  }

  return (
    <div className="flex flex-col gap-4.5">
      <div role="tablist" aria-label={t.grupo} className="flex flex-wrap gap-2">
        {Object.entries(IDIOMAS).map(([clave, nombre]) => {
          const activa = clave === idioma
          const conError = campos.some((c) => errors[`${c.nombre}_${clave}`])
          return (
            <button
              key={clave}
              id={`pestana-${clave}`}
              type="button"
              role="tab"
              aria-selected={activa}
              aria-controls="panel-idioma"
              tabIndex={activa ? 0 : -1}
              onClick={() => setIdioma(clave)}
              onKeyDown={alPresionar}
              className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-bold ${
                activa
                  ? 'border-washi bg-washi text-sumi'
                  : 'border-piedra hover:border-oro'
              }`}
            >
              {nombre} {conError && t.revisar}
            </button>
          )
        })}
      </div>
      <div
        id="panel-idioma"
        role="tabpanel"
        aria-labelledby={`pestana-${idioma}`}
        className="grid gap-4.5 sm:grid-cols-2"
      >
        {idioma === 'en' && (
          <p className="text-sm text-niebla sm:col-span-2">{t.ayuda}</p>
        )}
        {campos.map(({ nombre, ancho, obligatorio, ...campo }) => {
          const completo = `${nombre}_${idioma}`
          return (
            <div key={completo} className={ancho ? 'sm:col-span-2' : ''}>
              <CampoTexto
                nombre={completo}
                lang={idioma}
                obligatorio={obligatorio && idioma === 'es'}
                {...campo}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CamposBilingues
