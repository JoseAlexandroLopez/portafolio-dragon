import { TIPOS_OBRA } from '../data/opciones'
import { enIdioma } from '../lib/enIdioma'
import { urlArchivo } from '../lib/urlArchivo'
import ImagenRayas from './ImagenRayas'

const FALTA = {
  es: { obra: '[obra]', titulo: '[título]' },
  en: { obra: '[artwork]', titulo: '[title]' },
}

// Pintura, dibujo o foto de la galería de arte. El título ya la nombra, por eso alt va vacío.
function TarjetaObra({ obra, idioma }) {
  const detalle = [
    TIPOS_OBRA[obra.tipo]?.[idioma],
    enIdioma(obra, 'tecnica', idioma),
    obra.anio,
  ]

  return (
    <figure className="papel w-full max-w-80 overflow-hidden rounded-[14px]">
      <ImagenRayas
        src={urlArchivo('obras', obra.imagen_path)}
        alt=""
        texto={FALTA[idioma].obra}
        className="aspect-4/5 w-full"
      />
      <figcaption className="p-4">
        <p className="font-titulo text-lg leading-tight font-bold wrap-anywhere">
          {enIdioma(obra, 'titulo', idioma) || FALTA[idioma].titulo}
        </p>
        <p className="mt-1 text-sm wrap-anywhere">
          {detalle.filter(Boolean).join(' · ')}
        </p>
      </figcaption>
    </figure>
  )
}

export default TarjetaObra
