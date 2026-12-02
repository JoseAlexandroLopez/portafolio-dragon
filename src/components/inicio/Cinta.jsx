import { useState } from 'react'
import { TECNOLOGIAS } from '../../data/inicio'
import { useIdioma } from '../../lib/useIdioma'
import Icono from '../Icono'

const TEXTOS = {
  es: { pausar: 'Pausar la cinta', mover: 'Mover la cinta' },
  en: { pausar: 'Pause the ticker', mover: 'Play the ticker' },
}

function Grupo({ nombres, className = '', ...props }) {
  return (
    <ul
      className={`flex min-w-screen shrink-0 items-center justify-around gap-7 pr-7 motion-reduce:min-w-0 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-start motion-reduce:gap-y-1 motion-reduce:pr-0 ${className}`}
      {...props}
    >
      {nombres.map((nombre) => (
        <li key={nombre} className="flex items-center gap-7">
          {nombre}
          <span className="size-4 bg-sumi [clip-path:polygon(50%_0,60%_40%,100%_50%,60%_60%,50%_100%,40%_60%,0_50%,40%_40%)]" />
        </li>
      ))}
    </ul>
  )
}

// Cinta de tecnologías: avanza sola con CSS. La lista va dos veces para que no
// se vea el salto. Con movimiento reducido queda quieta y completa.
function Cinta() {
  const idioma = useIdioma()
  const t = TEXTOS[idioma]
  const [quieta, setQuieta] = useState(false)

  return (
    <div className="flex min-h-16 items-center bg-bermellon text-sumi [--foco:var(--color-sumi)]">
      <div className="min-w-0 flex-1 overflow-hidden motion-reduce:px-6 motion-reduce:py-4 sm:motion-reduce:px-16 lg:motion-reduce:pl-48">
        <div
          className={`flex w-max font-titulo text-[1.375rem] leading-tight font-bold tracking-[0.12em] whitespace-nowrap uppercase hover:[animation-play-state:paused] motion-safe:animate-cinta motion-reduce:w-auto ${
            quieta ? '[animation-play-state:paused]!' : ''
          }`}
        >
          <Grupo nombres={TECNOLOGIAS[idioma]} />
          <Grupo
            nombres={TECNOLOGIAS[idioma]}
            aria-hidden="true"
            className="motion-reduce:hidden"
          />
        </div>
      </div>
      <button
        type="button"
        aria-label={quieta ? t.mover : t.pausar}
        onClick={() => setQuieta(!quieta)}
        className="flex size-16 shrink-0 cursor-pointer items-center justify-center -outline-offset-6! motion-reduce:hidden"
      >
        <Icono nombre={quieta ? 'play' : 'pausa'} tamano={24} />
      </button>
    </div>
  )
}

export default Cinta
