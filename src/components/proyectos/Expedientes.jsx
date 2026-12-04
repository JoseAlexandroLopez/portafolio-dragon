import { useState } from 'react'
import { AREAS } from '../../data/proyectos'
import { rutaProyecto } from '../../data/secciones'
import { TEXTOS } from '../../i18n/textos'
import { enIdioma } from '../../lib/enIdioma'
import { useProyectos } from '../../lib/useDatos'
import { useIdioma, useTextos } from '../../lib/useIdioma'
import Aparece from '../Aparece'
import Boton from '../Boton'
import EstadoError from '../estados/EstadoError'
import EstadoVacio from '../estados/EstadoVacio'
import Esqueleto from '../estados/Esqueleto'
import Icono from '../Icono'
import Movimiento from '../Movimiento'
import Baraja from './Baraja'
import EnlacesExpediente from './EnlacesExpediente'
import FichaExpediente from './FichaExpediente'
import Stack from './Stack'

// Filtro y carta que dejaste, para volver a lo mismo al salir de un expediente.
const recuerdo = { area: null, slug: null }

function Filtros({ areas, activa, alFiltrar }) {
  const idioma = useIdioma()
  const t = useTextos().proyectos
  const opciones = [null, ...areas]

  return (
    <div role="group" aria-label={t.filtrar} className="flex flex-wrap gap-2">
      {opciones.map((area) => (
        <button
          key={area ?? 'todos'}
          type="button"
          aria-pressed={area === activa}
          onClick={() => alFiltrar(area)}
          className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-bold hundible ${
            area === activa
              ? 'border-sumi bg-sumi text-washi'
              : 'border-piedra hover:border-bermellon-osc'
          }`}
        >
          {area ? AREAS[area][idioma] : t.todos}
        </button>
      ))}
    </div>
  )
}

// Resumen de la carta del frente.
function Resumen({ proyecto }) {
  const idioma = useIdioma()
  const resumen = enIdioma(proyecto, 'resumen', idioma)

  return (
    <article className="flex w-full flex-col items-start gap-5 rounded-[20px] bg-sumi p-6 text-washi [--foco:var(--color-oro)] motion-safe:animate-aparecer sm:p-10">
      <FichaExpediente proyecto={proyecto} idioma={idioma} />
      <h2 className="text-[1.75rem] leading-[1.1] font-bold wrap-anywhere sm:text-4xl">
        {enIdioma(proyecto, 'titulo', idioma)}
      </h2>
      {resumen && <p className="max-w-3xl wrap-anywhere">{resumen}</p>}
      {proyecto.stack.length > 0 && <Stack stack={proyecto.stack} />}
      <div className="flex flex-wrap gap-2.5">
        <Boton to={rutaProyecto(proyecto.slug)}>
          {TEXTOS[idioma].proyectos.abrir} <Icono nombre="siguiente" />
        </Boton>
        <EnlacesExpediente
          proyecto={proyecto}
          idioma={idioma}
          variante="secundario"
        />
      </div>
    </article>
  )
}

function Lista({ proyectos }) {
  const idioma = useIdioma()
  const t = useTextos().proyectos
  const [area, setArea] = useState(recuerdo.area)
  const [slug, setSlug] = useState(recuerdo.slug)

  // Solo las áreas que tienen algún proyecto.
  const areas = Object.keys(AREAS).filter((clave) =>
    proyectos.some((p) => p.area === clave),
  )
  const activa = areas.includes(area) ? area : null
  const visibles = activa
    ? proyectos.filter((p) => p.area === activa)
    : proyectos
  const elegido = Math.max(
    0,
    visibles.findIndex((p) => p.slug === slug),
  )

  function filtrar(nueva) {
    recuerdo.area = nueva
    setArea(nueva)
  }

  function elegir(i) {
    recuerdo.slug = visibles[i].slug
    setSlug(visibles[i].slug)
  }

  return (
    <div className="flex w-full max-w-7xl flex-col gap-6">
      {areas.length > 1 && (
        <Filtros areas={areas} activa={activa} alFiltrar={filtrar} />
      )}
      <Baraja
        key={activa}
        proyectos={visibles}
        elegido={elegido}
        alElegir={elegir}
      />
      {/* Va fuera de la baraja, que se crea de nuevo con cada filtro: así también se
          anuncia lo que quedó al filtrar. */}
      <p aria-live="polite" className="sr-only">
        {t.expediente} {elegido + 1} {t.de} {visibles.length}:{' '}
        {enIdioma(visibles[elegido], 'titulo', idioma)}
      </p>
      <Aparece>
        <Resumen
          key={visibles[elegido].id}
          proyecto={visibles[elegido]}
        />
      </Aparece>
    </div>
  )
}

// Contenido de la página Proyectos.
function Expedientes() {
  const { data, isPending, isLoadingError, refetch } = useProyectos()

  if (isPending) return <Esqueleto seccion="proyectos" />
  if (isLoadingError) return <EstadoError alReintentar={refetch} />
  if (data.length === 0) return <EstadoVacio seccion="proyectos" papel />
  return (
    <Movimiento>
      <Lista proyectos={data} />
    </Movimiento>
  )
}

export default Expedientes
