import { enIdioma } from '../lib/enIdioma'
import { urlArchivo } from '../lib/urlArchivo'
import Icono from './Icono'
import ImagenRayas from './ImagenRayas'

const FALTA = { es: '[título del video]', en: '[video title]' }

// Video vertical de FLOX.
function TarjetaVideo({ video, idioma }) {
  return (
    <article
      className={`relative flex aspect-9/16 w-60 max-w-full flex-col overflow-hidden rounded-2xl border-2 ${
        video.destacado ? 'border-bermellon' : 'border-linea'
      }`}
    >
      <div className="relative flex min-h-0 flex-1 items-center justify-center">
        <ImagenRayas
          src={urlArchivo('videos', video.miniatura_path)}
          alt=""
          className="absolute inset-0"
        />
        <span className="relative rounded-full bg-sumi p-2.5 text-oro">
          <Icono nombre="play" tamano={34} />
        </span>
      </div>
      <p className="absolute top-3.5 left-3.5 rounded-full bg-sumi px-3 py-1 font-titulo text-xs font-bold tracking-[0.14em] text-oro uppercase">
        TikTok
      </p>
      <h3 className="bg-sumi p-3.5 text-base leading-tight font-bold wrap-anywhere">
        {enIdioma(video, 'titulo', idioma) || FALTA[idioma]}
      </h3>
    </article>
  )
}

export default TarjetaVideo
