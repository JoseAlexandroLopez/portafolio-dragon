import { enIdioma } from '../../lib/enIdioma'
import { urlArchivo } from '../../lib/urlArchivo'
import { useIdioma, useTextos } from '../../lib/useIdioma'
import Icono from '../Icono'
import ImagenRayas from '../ImagenRayas'

const COLORES = {
  papel: { caja: 'papel', icono: 'text-bermellon-osc', rotulo: 'text-piedra' },
  bermellon: {
    caja: 'bg-bermellon text-sumi [--foco:var(--color-sumi)]',
    icono: '',
    rotulo: '',
  },
}

function Foto({ foto }) {
  const idioma = useIdioma()
  const pie = enIdioma(foto, 'pie', idioma)

  return (
    <figure className="relative overflow-hidden rounded-xl">
      <ImagenRayas
        src={urlArchivo('fotos', foto.imagen_path)}
        alt=""
        texto={useTextos().falta.foto}
        ancho={640}
        alto={360}
        className="aspect-video w-full"
      />
      {pie && (
        <figcaption className="absolute right-3 bottom-3 ml-3 rounded-lg bg-sumi px-3 py-2 font-titulo text-xs leading-snug font-bold text-washi wrap-anywhere">
          {pie}
        </figcaption>
      )}
    </figure>
  )
}

// Marco de un minijuego. Con "foto", la foto ocupa el lugar del ícono.
function TarjetaJuego({
  icono,
  nombre,
  titulo,
  foto,
  color = 'papel',
  children,
}) {
  const estilos = COLORES[color]

  return (
    <article
      className={`flex min-w-0 flex-col gap-4 rounded-[18px] p-5 sm:p-6.5 ${estilos.caja}`}
    >
      {foto && <Foto foto={foto} />}
      <div className="flex items-center gap-3.5">
        {!foto && (
          <Icono nombre={icono} tamano={42} className={estilos.icono} />
        )}
        <div className="min-w-0">
          <p
            className={`font-titulo text-xs font-bold tracking-[0.22em] wrap-anywhere uppercase ${estilos.rotulo}`}
          >
            {nombre}
          </p>
          <h2 className="mt-0.5 text-2xl leading-tight font-bold">{titulo}</h2>
        </div>
      </div>
      {children}
    </article>
  )
}

export default TarjetaJuego
