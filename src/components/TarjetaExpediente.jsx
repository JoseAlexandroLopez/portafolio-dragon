import { AREAS } from '../data/proyectos'
import { TEXTOS } from '../i18n/textos'
import { enIdioma } from '../lib/enIdioma'
import { urlArchivo } from '../lib/urlArchivo'
import ImagenRayas from './ImagenRayas'
import EtiquetaTipo from './proyectos/EtiquetaTipo'

// Carta de un proyecto en la baraja. Si falta el inglés, muestra el español.
// "envolver" recibe la portada y la devuelve dentro de otro elemento.
function TarjetaExpediente({
  proyecto,
  idioma,
  activa = false,
  titulo: Titulo = 'h3',
  envolver = (portada) => portada,
}) {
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
      <div className="relative h-42.5 shrink-0">
        {envolver(
          <ImagenRayas
            src={urlArchivo('portadas', proyecto.portada_path)}
            alt=""
            texto={TEXTOS[idioma].falta.portada}
            ancho={220}
            alto={170}
            className="size-full rounded-[10px]"
          />,
        )}
        <EtiquetaTipo
          tipo={proyecto.tipo}
          idioma={idioma}
          className="absolute bottom-2 left-2"
        />
      </div>
      <Titulo className="line-clamp-2 text-[22px] leading-[1.15] font-bold wrap-anywhere">
        {enIdioma(proyecto, 'titulo', idioma) || TEXTOS[idioma].falta.titulo}
      </Titulo>
      <p className="line-clamp-3 font-texto text-[13px] leading-normal wrap-anywhere">
        {enIdioma(proyecto, 'resumen', idioma)}
      </p>
    </article>
  )
}

export default TarjetaExpediente
