import { useId } from 'react'
import { ALTO, largoDe } from '../../lib/sendero'

const ANCHO_CERROS = 1200 // a partir de aquí el dibujo se repite
const CIMAS =
  'M0 220 90 140 150 185 260 80 340 160 420 120 520 205 640 100 730 175 820 130 930 65 1030 170 1110 145 1200 220V390H0Z'
const NIEVE =
  'M260 80 223 115 242 108 256 122 272 108 295 115ZM640 100 606 130 624 124 638 136 655 124 676 130ZM930 65 887 93 906 88 922 102 938 87 956 93Z'
const CERROS =
  'M0 270 110 200 200 250 330 175 450 255 560 210 690 260 800 185 930 250 1060 205 1200 270V390H0Z'

// Fila de montañas que se repite. "velocidad" es cuánto se mueve por cada píxel
// que avanza el dragón: las más lejanas, menos. La mueve Camino.
function Montanas({ velocidad, largo, children }) {
  const dibujo = useId()

  return (
    <svg
      data-velocidad={velocidad}
      style={{ width: `calc(100% + ${largo * velocidad}px)` }}
      className="absolute inset-y-0 left-0 h-full will-change-transform"
    >
      <defs>
        <pattern
          id={dibujo}
          width={ANCHO_CERROS}
          height={ALTO}
          patternUnits="userSpaceOnUse"
        >
          {children}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${dibujo})`} />
    </svg>
  )
}

// El sol y las montañas, detrás del sendero. El sol sale al final del camino.
function Paisaje({ total }) {
  const largo = largoDe(total)

  return (
    <div aria-hidden="true">
      <div data-pista className="absolute top-0 left-0 will-change-transform">
        <div
          style={{ left: largo + 24 }}
          className="absolute top-5 size-56 rounded-full bg-bermellon"
        />
      </div>
      <Montanas velocidad={0.35} largo={largo}>
        <path d={CIMAS} className="fill-sumi-2" />
        <path d={NIEVE} className="fill-piedra" />
      </Montanas>
      <Montanas velocidad={0.65} largo={largo}>
        <path d={CERROS} className="fill-sumi-3" />
      </Montanas>
    </div>
  )
}

export default Paisaje
