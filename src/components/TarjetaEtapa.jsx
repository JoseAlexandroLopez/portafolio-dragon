import { TIPOS_TRAYECTORIA } from '../data/opciones'
import { enIdioma } from '../lib/enIdioma'
import { periodoLegible } from '../lib/fechas'

const FALTA = { es: '[título]', en: '[title]' }

// Detalle de una etapa de la trayectoria.
function TarjetaEtapa({ etapa, idioma, nivel: Titulo = 'h3' }) {
  const { inicio, fin, organizacion, tipo } = etapa
  const rol = enIdioma(etapa, 'rol', idioma)
  const descripcion = enIdioma(etapa, 'descripcion', idioma)
  const rotulo = [
    periodoLegible(inicio, fin, idioma),
    TIPOS_TRAYECTORIA[tipo]?.[idioma],
  ]
  const lugar = [organizacion, rol].filter(Boolean).join(' · ')

  return (
    <article className="size-full rounded-[14px] border border-linea bg-sumi-2 p-5 sm:px-7 sm:py-6">
      <p className="font-titulo text-xs font-bold tracking-[0.14em] text-oro uppercase">
        {rotulo.filter(Boolean).join(' · ')}
      </p>
      <Titulo className="mt-1.5 text-xl leading-tight font-bold wrap-anywhere">
        {enIdioma(etapa, 'titulo', idioma) || FALTA[idioma]}
      </Titulo>
      {lugar && (
        <p className="mt-1 text-sm text-niebla wrap-anywhere">{lugar}</p>
      )}
      {descripcion && (
        <p className="mt-3 max-w-prose wrap-anywhere whitespace-pre-line">
          {descripcion}
        </p>
      )}
    </article>
  )
}

export default TarjetaEtapa
