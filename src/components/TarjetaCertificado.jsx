import { enIdioma } from '../lib/enIdioma'
import { fechaLegible } from '../lib/fechas'

const FALTA = { es: '[nombre]', en: '[name]' }

// Sello del libro de certificados, con su detalle.
function TarjetaCertificado({ certificado, idioma }) {
  const { siglas, institucion, fecha, credencial_id } = certificado

  return (
    <article className="papel flex w-full flex-col items-center gap-4 rounded-2xl p-6 text-center">
      <span className="flex size-24 -rotate-3 items-center justify-center overflow-hidden rounded-[10px] bg-sumi p-1">
        <span className="flex size-full items-center justify-center rounded-lg border-3 border-washi font-titulo text-xl font-bold text-washi uppercase">
          {siglas || '—'}
        </span>
      </span>
      <h3 className="text-lg leading-tight font-bold wrap-anywhere">
        {enIdioma(certificado, 'nombre', idioma) || FALTA[idioma]}
      </h3>
      <p className="text-sm wrap-anywhere">
        {institucion}
        <span className="block">{fechaLegible(fecha, idioma)}</span>
      </p>
      {credencial_id && (
        <p className="text-sm wrap-anywhere">ID: {credencial_id}</p>
      )}
    </article>
  )
}

export default TarjetaCertificado
