import { TIPOS_TRAYECTORIA } from '../data/opciones'
import { TEXTOS } from '../i18n/textos'
import { enIdioma } from '../lib/enIdioma'
import { periodoLegible } from '../lib/fechas'

const CAJA =
  'size-full rounded-[14px] border border-linea bg-sumi-2 p-5 sm:px-7 sm:py-6'
const APAISADA = 'grid gap-x-10 lg:grid-cols-2'

// Detalle de una etapa de la trayectoria.
// "apaisada" la deja sin caja y pone la descripción al lado, para ocupar poco alto.
function TarjetaEtapa({
  etapa,
  idioma,
  nivel: Titulo = 'h3',
  apaisada = false,
}) {
  const { inicio, fin, organizacion, tipo } = etapa
  const rol = enIdioma(etapa, 'rol', idioma)
  const descripcion = enIdioma(etapa, 'descripcion', idioma)
  const rotulo = [
    periodoLegible(inicio, fin, idioma),
    TIPOS_TRAYECTORIA[tipo]?.[idioma],
  ]
  const lugar = [organizacion, rol].filter(Boolean).join(' · ')

  return (
    <article className={apaisada ? APAISADA : CAJA}>
      <div className="min-w-0">
        <p className="font-titulo text-xs font-bold tracking-[0.14em] text-oro uppercase">
          {rotulo.filter(Boolean).join(' · ')}
        </p>
        <Titulo className="mt-1.5 text-xl leading-tight font-bold wrap-anywhere">
          {enIdioma(etapa, 'titulo', idioma) || TEXTOS[idioma].falta.titulo}
        </Titulo>
        {lugar && (
          <p className="mt-1 text-sm text-niebla wrap-anywhere">{lugar}</p>
        )}
      </div>
      {descripcion && (
        <p
          className={`mt-3 max-w-prose min-w-0 wrap-anywhere whitespace-pre-line ${
            apaisada ? 'lg:mt-0' : ''
          }`}
        >
          {descripcion}
        </p>
      )}
    </article>
  )
}

export default TarjetaEtapa
