import { AREAS } from '../data/proyectos'
import { enIdioma } from '../lib/enIdioma'
import { urlArchivo } from '../lib/urlArchivo'
import ImagenRayas from './ImagenRayas'

const FALTA = {
  es: { titulo: '[título]', portada: '[portada]' },
  en: { titulo: '[title]', portada: '[cover]' },
}

// Carta de un proyecto en la baraja. Si falta el inglés, muestra el español.
function TarjetaExpediente({ proyecto, idioma, activa = false }) {
  return (
    <article
      className={`flex h-92.5 w-65 max-w-full flex-col gap-3 overflow-hidden rounded-2xl border-2 bg-sumi p-4.5 font-titulo text-washi ${
        activa ? 'border-bermellon' : 'border-sumi'
      }`}
    >
      <p className="flex justify-between gap-2 text-xs font-bold tracking-[0.2em] text-oro uppercase">
        <span className="whitespace-nowrap">{proyecto.codigo}</span>
        <span className="truncate">{AREAS[proyecto.area]?.[idioma]}</span>
      </p>
      <ImagenRayas
        src={urlArchivo(proyecto.portada_path)}
        alt=""
        texto={FALTA[idioma].portada}
        className="h-42.5 rounded-[10px]"
      />
      <h3 className="line-clamp-2 text-[22px] leading-[1.15] font-bold wrap-anywhere">
        {enIdioma(proyecto, 'titulo', idioma) || FALTA[idioma].titulo}
      </h3>
      <p className="line-clamp-3 font-texto text-[13px] leading-normal wrap-anywhere">
        {enIdioma(proyecto, 'resumen', idioma)}
      </p>
    </article>
  )
}

export default TarjetaExpediente
