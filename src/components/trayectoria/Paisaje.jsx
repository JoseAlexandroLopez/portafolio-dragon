import { useId } from 'react'
import { ALTO, MARGEN, PASO, trazoSendero } from '../../lib/sendero'

const ANCHO_CERROS = 1200 // a partir de aquí el dibujo se repite
const CIMAS =
  'M0 220 90 140 150 185 260 80 340 160 420 120 520 205 640 100 730 175 820 130 930 65 1030 170 1110 145 1200 220V390H0Z'
const NIEVE =
  'M260 80 223 115 242 108 256 122 272 108 295 115ZM640 100 606 130 624 124 638 136 655 124 676 130ZM930 65 887 93 906 88 922 102 938 87 956 93Z'
const CERROS =
  'M0 270 110 200 200 250 330 175 450 255 560 210 690 260 800 185 930 250 1060 205 1200 270V390H0Z'
const ANDENES = [34, 64, 94] // líneas de los andenes, debajo del sendero

// Montañas, sol y sendero, detrás de las etapas.
// El sol sale al final del camino.
function Paisaje({ total }) {
  const cerros = useId()
  const largo = (total - 1) * PASO
  const sendero = trazoSendero(total)
  const inicio = `calc((100% - ${largo}px) / 2)`

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div
        style={{ left: `calc((100% + ${largo}px) / 2 + 24px)` }}
        className="absolute top-5 size-56 rounded-full bg-bermellon"
      />
      <svg className="absolute inset-0 size-full">
        <defs>
          <pattern
            id={cerros}
            width={ANCHO_CERROS}
            height={ALTO}
            patternUnits="userSpaceOnUse"
          >
            <path d={CIMAS} className="fill-sumi-2" />
            <path d={NIEVE} className="fill-piedra" />
            <path d={CERROS} className="fill-sumi-3" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${cerros})`} />
      </svg>
      <svg
        style={{ left: inicio }}
        width={largo}
        height={ALTO}
        fill="none"
        className="absolute top-0 overflow-visible"
      >
        <path d={`${sendero} V ${ALTO} H ${-MARGEN} Z`} className="fill-linea" />
        {ANDENES.map((baja) => (
          <path
            key={baja}
            d={sendero}
            transform={`translate(0 ${baja})`}
            strokeWidth="2"
            className="stroke-sumi-3"
          />
        ))}
        <path
          d={sendero}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="2 12"
          className="stroke-washi"
        />
      </svg>
    </div>
  )
}

export default Paisaje
