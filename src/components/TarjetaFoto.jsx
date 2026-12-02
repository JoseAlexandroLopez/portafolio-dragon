import { enIdioma } from '../lib/enIdioma'
import { urlArchivo } from '../lib/urlArchivo'
import ImagenRayas from './ImagenRayas'

const FALTA = {
  es: { foto: '[foto]', pie: '[pie de foto]' },
  en: { foto: '[photo]', pie: '[caption]' },
}

// Foto personal como una instantánea. El pie ya la describe, por eso alt va vacío.
function TarjetaFoto({ foto, idioma }) {
  return (
    <figure className="w-full max-w-80 rounded bg-washi-2 p-3.5 text-sumi">
      <ImagenRayas
        src={urlArchivo('fotos', foto.imagen_path)}
        alt=""
        texto={FALTA[idioma].foto}
        className="aspect-square w-full rounded-xs"
      />
      <figcaption className="mt-3 font-titulo text-lg leading-tight font-bold wrap-anywhere">
        {enIdioma(foto, 'pie', idioma) || FALTA[idioma].pie}
      </figcaption>
    </figure>
  )
}

export default TarjetaFoto
