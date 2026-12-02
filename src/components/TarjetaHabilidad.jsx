import { Link } from 'react-router'
import { AREAS } from '../data/proyectos'
import { enIdioma } from '../lib/enIdioma'
import Icono from './Icono'

const TEXTOS = {
  es: {
    titulo: '[título]',
    nivel: (n) => `Nivel ${n} de 5`,
    herramientas: 'Herramientas',
    proyecto: 'Lo apliqué en',
  },
  en: {
    titulo: '[title]',
    nivel: (n) => `Level ${n} of 5`,
    herramientas: 'Tools',
    proyecto: 'I applied it in',
  },
}

const ROTULO =
  'mt-7 mb-2.5 text-xs font-bold tracking-[0.24em] text-niebla uppercase'

function Descripcion({ habilidad, idioma }) {
  const texto = enIdioma(habilidad, 'descripcion', idioma)

  return (
    <>
      {habilidad.profundidad && (
        <p className="mt-1 text-sm text-niebla">
          {TEXTOS[idioma].nivel(habilidad.profundidad)}
        </p>
      )}
      {texto && (
        <p className="mt-3 font-texto text-[1.0625rem] wrap-anywhere">{texto}</p>
      )}
    </>
  )
}

// Con "ruta" es un enlace. En la vista previa del panel va sin ella.
function Proyecto({ nombre, ruta }) {
  const clases =
    'flex min-h-11 items-center justify-between gap-3 rounded-[10px] border border-bermellon bg-sumi px-4.5 py-3.5 font-bold wrap-anywhere'

  if (!ruta) return <p className={clases}>{nombre}</p>
  return (
    <Link to={ruta} className={`${clases} transition-colors hover:border-oro`}>
      <span className="min-w-0">{nombre}</span>
      <Icono nombre="siguiente" className="text-bermellon" />
    </Link>
  )
}

// Detalle de una llama del sol de técnicas: las habilidades de un área.
// Con una sola habilidad, su nombre es el título; con varias, el del área.
// proyectos: [{ clave, nombre, ruta }]
function TarjetaHabilidad({
  habilidades,
  proyectos = [],
  idioma,
  rotulo,
  nivel: Titulo = 'h3',
}) {
  const t = TEXTOS[idioma]
  const Subtitulo = Titulo === 'h2' ? 'h3' : 'h4'
  const [primera] = habilidades
  const varias = habilidades.length > 1
  const area = AREAS[primera.area]?.[idioma]
  const nombrar = (h) => enIdioma(h, 'titulo', idioma) || t.titulo
  const herramientas = [...new Set(habilidades.flatMap((h) => h.herramientas))]

  return (
    <article className="w-full rounded-[14px] border border-linea bg-sumi-2 p-5 font-titulo sm:p-7 motion-safe:animate-aparecer">
      <p className="text-[0.8125rem] font-bold tracking-[0.24em] text-oro uppercase">
        {rotulo ?? area}
      </p>
      <Titulo className="mt-2 text-[1.75rem] leading-[1.1] font-bold wrap-anywhere sm:text-[2.125rem]">
        {varias ? area : nombrar(primera)}
      </Titulo>
      {varias ? (
        <ul className="mt-5 flex flex-col gap-5">
          {habilidades.map((habilidad) => (
            <li key={habilidad.id} className="border-l-2 border-oro pl-4">
              <Subtitulo className="text-lg leading-tight font-bold wrap-anywhere">
                {nombrar(habilidad)}
              </Subtitulo>
              <Descripcion habilidad={habilidad} idioma={idioma} />
            </li>
          ))}
        </ul>
      ) : (
        <Descripcion habilidad={primera} idioma={idioma} />
      )}
      {herramientas.length > 0 && (
        <>
          <p className={ROTULO}>{t.herramientas}</p>
          <ul className="flex flex-wrap gap-2">
            {herramientas.map((herramienta) => (
              <li
                key={herramienta}
                className="rounded-lg border border-linea bg-sumi px-3 py-1.5 text-sm font-semibold wrap-anywhere"
              >
                {herramienta}
              </li>
            ))}
          </ul>
        </>
      )}
      {proyectos.length > 0 && (
        <>
          <p className={ROTULO}>{t.proyecto}</p>
          <div className="flex flex-col gap-2">
            {proyectos.map(({ clave, nombre, ruta }) => (
              <Proyecto key={clave} nombre={nombre} ruta={ruta} />
            ))}
          </div>
        </>
      )}
    </article>
  )
}

export default TarjetaHabilidad
