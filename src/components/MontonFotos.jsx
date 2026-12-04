import { useState } from 'react'
import { useFotos } from '../lib/useDatos'
import { useDeslizar } from '../lib/useDeslizar'
import { useIdioma, useT, useTextos } from '../lib/useIdioma'
import { useMovimientoReducido } from '../lib/useMovimientoReducido'
import EstadoError from './estados/EstadoError'
import EstadoVacio from './estados/EstadoVacio'
import Esqueleto from './estados/Esqueleto'
import Icono from './Icono'
import TarjetaFoto from './TarjetaFoto'

// Sitio de cada foto en el montón, de arriba hacia abajo.
// x, y: porcentaje del tamaño de la foto. giro: grados.
const SITIOS = [
  { x: 0, y: 0, giro: -2 },
  { x: 14, y: -2.5, giro: 6 },
  { x: -14, y: 2, giro: -8 },
  { x: 7.5, y: 4, giro: 11 },
  { x: -7, y: -3.5, giro: -13 },
]

// Las que no entran en el montón esperan escondidas debajo de la última.
function estiloDe(puesto) {
  const { x, y, giro } = SITIOS[puesto] ?? SITIOS.at(-1)
  return {
    transform: `translate(${x}%, ${y}%) rotate(${giro}deg)`,
    zIndex: -puesto,
    opacity: puesto < SITIOS.length ? 1 : 0,
  }
}

// Solo se dibujan las que se ven, la que viene y la anterior:
// así no se descargan todas las fotos de una vez.
function seDibuja(puesto, total) {
  return puesto <= SITIOS.length || puesto === total - 1
}

function Flecha({ icono, className, ...props }) {
  return (
    <button
      type="button"
      className={`flex size-13 cursor-pointer items-center justify-center rounded-full border hundible ${className}`}
      {...props}
    >
      <Icono nombre={icono} tamano={22} />
    </button>
  )
}

function Monton({ fotos }) {
  const idioma = useIdioma()
  const t = useTextos().fotos
  const total = fotos.length
  const [actual, setActual] = useState(0)
  // Por si al actualizar los datos quedan menos fotos.
  const arriba = actual % total
  const pie = useT(fotos[arriba])('pie')
  const varias = total > 1

  const reducido = useMovimientoReducido()
  const mover = (pasos) => setActual((arriba + pasos + total) % total)
  const { movido, gestos } = useDeslizar(mover)
  // Mientras se desliza, la foto de arriba sigue al dedo. Al soltar, vuelve al montón.
  const arrastre =
    movido === null || reducido
      ? undefined
      : { translate: `${movido}px`, transitionDuration: '0s' }

  function alPresionarTecla(evento) {
    if (evento.key === 'ArrowRight') mover(1)
    else if (evento.key === 'ArrowLeft') mover(-1)
  }

  return (
    <div
      role="group"
      aria-label={t.mesa}
      onKeyDown={varias ? alPresionarTecla : undefined}
      className="flex w-full flex-col gap-12 pt-11 pb-6 sm:gap-16 sm:pt-13"
    >
      {/* Sin este div, el montón no crece cuando un pie de foto es largo. */}
      <div>
        <div
          className="group relative isolate mx-auto grid aspect-32/41 w-[62%] max-w-80 touch-pan-y select-none"
          {...(varias && gestos)}
        >
          {fotos.map((foto, i) => {
            const puesto = (i - arriba + total) % total
            if (!seDibuja(puesto, total)) return null
            return (
              <div
                key={foto.id}
                aria-hidden={puesto > 0}
                style={{ ...estiloDe(puesto), ...(puesto === 0 && arrastre) }}
                className={`col-start-1 row-start-1 flex rounded transition-[transform,translate,opacity] duration-300 ease-out ${
                  puesto === 0
                    ? '-outline-offset-6 outline-bermellon-osc group-has-focus-visible:outline-2'
                    : ''
                }`}
              >
                <TarjetaFoto foto={foto} idioma={idioma} />
              </div>
            )
          })}
          {varias && (
            // Cubre el montón. El foco se marca en la foto de arriba.
            <button
              type="button"
              aria-label={`${t.foto}: ${pie}. ${t.pasar}`}
              onClick={() => mover(1)}
              className="absolute -inset-x-6 -inset-y-4 cursor-pointer outline-none!"
            />
          )}
        </div>
      </div>

      {varias && (
        <div className="relative flex items-center justify-between gap-4 px-6">
          <div className="min-w-0">
            <p
              aria-live="polite"
              className="font-titulo text-sm font-bold tracking-[0.16em] uppercase"
            >
              {t.foto} {arriba + 1} {t.de} {total}
              <span className="sr-only">: {pie}</span>
            </p>
            <p className="mt-1 text-[0.8125rem] leading-snug text-niebla">
              {t.toca}
            </p>
          </div>
          <div className="flex shrink-0 gap-2.5">
            <Flecha
              icono="anterior"
              aria-label={t.anterior}
              onClick={() => mover(-1)}
              className="border-piedra hover:border-bermellon"
            />
            <Flecha
              icono="siguiente"
              aria-label={t.siguiente}
              onClick={() => mover(1)}
              className="border-transparent bg-bermellon text-sumi hover:bg-oro"
            />
          </div>
        </div>
      )}
    </div>
  )
}

// Fotos publicadas de un lugar, en un montón. Va dentro de <MesaFotos>.
function MontonFotos({ lugar }) {
  const { data, isPending, isLoadingError, refetch } = useFotos(lugar)

  if (isPending) return <Esqueleto seccion="fotos" />
  if (data?.length) return <Monton fotos={data} />
  return (
    <div className="flex w-full justify-center p-6">
      {isLoadingError ? (
        <EstadoError alReintentar={refetch} />
      ) : (
        <EstadoVacio seccion="fotos" />
      )}
    </div>
  )
}

export default MontonFotos
