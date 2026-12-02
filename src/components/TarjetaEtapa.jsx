import { enIdioma } from '../lib/enIdioma'
import { periodoLegible } from '../lib/fechas'

const FALTA = { es: '[título]', en: '[title]' }

// Parada del camino de la trayectoria.
function TarjetaEtapa({ etapa, idioma }) {
  const { inicio, fin, organizacion } = etapa
  const rol = enIdioma(etapa, 'rol', idioma)

  return (
    <article className="w-full rounded-[10px] border border-linea bg-sumi p-4">
      <p className="font-titulo text-xs font-bold tracking-[0.14em] text-oro uppercase">
        {periodoLegible(inicio, fin, idioma)}
      </p>
      <h3 className="mt-1 text-lg leading-tight font-bold wrap-anywhere">
        {enIdioma(etapa, 'titulo', idioma) || FALTA[idioma]}
      </h3>
      <p className="mt-1 text-sm text-niebla wrap-anywhere">
        {[organizacion, rol].filter(Boolean).join(' · ')}
      </p>
      <p className="mt-2 text-sm wrap-anywhere">
        {enIdioma(etapa, 'descripcion', idioma)}
      </p>
    </article>
  )
}

export default TarjetaEtapa
