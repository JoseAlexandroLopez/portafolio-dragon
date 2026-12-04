import { TEXTOS } from '../i18n/textos'
import { detalleObra } from '../lib/detalleObra'
import { enIdioma } from '../lib/enIdioma'
import { urlArchivo } from '../lib/urlArchivo'
import ImagenRayas from './ImagenRayas'

// Pintura, dibujo o foto de la galería de arte. El título ya la nombra, por eso alt va vacío.
// "envolver" recibe el título y lo devuelve dentro de otro elemento.
function TarjetaObra({ obra, idioma, envolver = (titulo) => titulo }) {
  return (
    <figure className="papel w-full max-w-80 overflow-hidden rounded-[14px]">
      <ImagenRayas
        src={urlArchivo('obras', obra.imagen_path)}
        alt=""
        texto={TEXTOS[idioma].falta.obra}
        ancho={320}
        alto={400}
        className="aspect-4/5 w-full transition-[scale] duration-120 ease-out motion-safe:group-active:scale-96"
      />
      <figcaption className="p-4">
        <p className="font-titulo text-lg leading-tight font-bold wrap-anywhere">
          {envolver(enIdioma(obra, 'titulo', idioma) || TEXTOS[idioma].falta.titulo)}
        </p>
        <p className="mt-1 text-sm wrap-anywhere">
          {detalleObra(obra, idioma)}
        </p>
      </figcaption>
    </figure>
  )
}

export default TarjetaObra
