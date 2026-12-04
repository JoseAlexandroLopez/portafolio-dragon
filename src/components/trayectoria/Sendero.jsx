import { ALTO, largoDe, MARGEN, trazoCamino, trazoSendero } from '../../lib/sendero'

const HONDO = 320 // suelo que sobra hacia abajo, para pantallas altas
const ANDENES = Array.from({ length: 12 }, (_, i) => 34 + i * 30) // líneas de los andenes

// El suelo con sus andenes y el sendero punteado.
// "camino" es el trazo invisible que sigue el dragón.
function Sendero({ total, camino }) {
  const trazo = trazoSendero(total)

  return (
    <svg
      aria-hidden="true"
      width={largoDe(total)}
      height={ALTO}
      fill="none"
      className="absolute top-0 left-0 overflow-visible"
    >
      <path d={`${trazo} V ${ALTO + HONDO} H ${-MARGEN} Z`} className="fill-linea" />
      {ANDENES.map((baja) => (
        <path
          key={baja}
          d={trazo}
          transform={`translate(0 ${baja})`}
          strokeWidth="2"
          className="stroke-sumi-3"
        />
      ))}
      <path
        d={trazo}
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="2 12"
        className="stroke-washi"
      />
      <path ref={camino} d={trazoCamino(total)} />
    </svg>
  )
}

export default Sendero
