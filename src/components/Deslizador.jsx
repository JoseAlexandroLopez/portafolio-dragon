import { useLayoutEffect, useRef, useState } from 'react'
import { useMovimientoReducido } from '../lib/useMovimientoReducido'
import Aparece from './Aparece'
import Icono from './Icono'

const UMBRAL = 4 // px de margen para saber si llegó a un extremo

function Flecha({ icono, apagada, ...props }) {
  return (
    <button
      type="button"
      aria-disabled={apagada}
      className="flex size-13 shrink-0 cursor-pointer items-center justify-center rounded-full border border-current hundible hover:border-bermellon apagable aria-disabled:cursor-default aria-disabled:hover:border-current"
      {...props}
    >
      <Icono nombre={icono} tamano={22} />
    </button>
  )
}

// Fila de tarjetas que se desliza de lado. Las flechas solo salen si no caben todas.
// "children" son los <li>.
function Deslizador({ intro, anterior, siguiente, children }) {
  const fila = useRef(null)
  const reducido = useMovimientoReducido()
  const [{ antes, despues }, setHay] = useState({ antes: false, despues: false })

  function medir() {
    const { scrollLeft, scrollWidth, clientWidth } = fila.current
    setHay({
      antes: scrollLeft > UMBRAL,
      despues: scrollLeft < scrollWidth - clientWidth - UMBRAL,
    })
  }

  // useLayoutEffect: deja de medir antes de que la fila salga de la página.
  useLayoutEffect(() => {
    const vigia = new ResizeObserver(medir)
    vigia.observe(fila.current)
    return () => vigia.disconnect()
  }, [])

  function mover(sentido) {
    fila.current.scrollBy({
      left: sentido * fila.current.clientWidth * 0.8,
      behavior: reducido ? 'instant' : 'smooth',
    })
  }

  return (
    <div className="flex w-full max-w-7xl min-w-0 flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <p className="max-w-2xl min-w-0 text-lg">{intro}</p>
        {(antes || despues) && (
          <div className="flex gap-2.5">
            <Flecha
              icono="anterior"
              aria-label={anterior}
              apagada={!antes}
              onClick={() => mover(-1)}
            />
            <Flecha
              icono="siguiente"
              aria-label={siguiente}
              apagada={!despues}
              onClick={() => mover(1)}
            />
          </div>
        )}
      </div>
      {/* El margen negativo deja sitio al borde del foco, que si no se corta. */}
      <Aparece
        como="ul"
        ref={fila}
        onScroll={medir}
        className="-m-1.5 flex snap-x snap-mandatory scroll-px-1.5 gap-5 overflow-x-auto overscroll-x-contain p-1.5 [scrollbar-width:none]"
      >
        {children}
      </Aparece>
    </div>
  )
}

export default Deslizador
