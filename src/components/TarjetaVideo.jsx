import { TEXTOS } from '../i18n/textos'
import { enIdioma } from '../lib/enIdioma'
import { urlArchivo } from '../lib/urlArchivo'
import { useVistaPrevia } from '../lib/useVistaPrevia'
import ImagenRayas from './ImagenRayas'

// Video vertical de FLOX. Si tiene clip, se reproduce sin sonido al pasar el mouse
// o al llegar con el teclado.
// "envolver" recibe el título y lo devuelve dentro de otro elemento.
function TarjetaVideo({ video, idioma, envolver = (titulo) => titulo }) {
  const { destacado, duracion, miniatura_path: portada } = video
  const clip = urlArchivo('videos', video.vista_previa_path)
  const { seVe, eventos, propsVideo } = useVistaPrevia(clip)

  return (
    <article
      {...eventos}
      className={`relative flex aspect-9/16 w-60 max-w-full flex-col overflow-hidden rounded-2xl border-2 transition-colors group-hover:border-oro ${
        destacado ? 'border-bermellon' : 'border-linea'
      }`}
    >
      <div className="relative min-h-0 flex-1">
        <ImagenRayas
          src={urlArchivo('videos', portada)}
          ancho={240}
          alto={427}
          alt=""
          texto={
            <span className="absolute inset-x-0 bottom-4 text-center">
              {TEXTOS[idioma].falta.portada}
            </span>
          }
          className="absolute inset-0"
        />
        {propsVideo && (
          <video
            {...propsVideo}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-200 ${
              seVe ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>
      {/* El botón de play se aparta mientras corre la vista previa. */}
      <span
        className={`absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-full text-sumi transition-[background-color,opacity,scale] duration-200 group-hover:bg-oro motion-safe:group-active:scale-90 ${
          destacado ? 'bg-bermellon' : 'bg-washi'
        } ${seVe ? 'opacity-0' : ''}`}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
      <p className="absolute top-3.5 left-3.5 rounded-full bg-sumi px-3 py-1 font-titulo text-xs font-bold tracking-[0.14em] text-oro uppercase">
        TikTok
      </p>
      <div className="bg-sumi p-3.5">
        <h3 className="text-base leading-tight font-bold wrap-anywhere">
          {envolver(enIdioma(video, 'titulo', idioma) || TEXTOS[idioma].falta.tituloVideo)}
        </h3>
        {duracion && <p className="mt-1 text-xs text-niebla">{duracion}</p>}
      </div>
    </article>
  )
}

export default TarjetaVideo
