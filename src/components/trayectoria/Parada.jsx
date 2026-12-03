import { alturaDe, ALTO, PASO } from '../../lib/sendero'

const ANCHO = 208
const SOBRE_EL_SOL = 42 // espacio entre el sol y la tarjeta
const RAYOS = Array.from({ length: 8 }, (_, i) => i * 45)

const CAJAS = {
  activa: 'border-sumi bg-bermellon text-sumi',
  normal: 'border-linea bg-sumi',
  meta: 'border-dashed border-piedra bg-sumi',
  metaActiva: 'border-dashed border-oro bg-sumi',
}

function SolParada({ pasada }) {
  return (
    <svg
      viewBox="-20 -20 40 40"
      width="40"
      height="40"
      aria-hidden="true"
      strokeWidth="2"
      strokeLinecap="round"
      className="stroke-oro"
    >
      {RAYOS.map((giro) => (
        <path key={giro} d="M0 -13V-17" transform={`rotate(${giro})`} />
      ))}
      <circle r="9" className={pasada ? 'fill-bermellon' : 'fill-sumi'} />
    </svg>
  )
}

// Una etapa sobre el sendero: un sol y su tarjeta encima.
// "meta" es la última parada, la que todavía no llega.
function Parada({
  indice,
  total,
  activa,
  pasada,
  meta,
  rotulo,
  titulo,
  detalle,
  alTocar,
}) {
  const y = alturaDe(indice)
  const largo = (total - 1) * PASO
  const caja = meta
    ? CAJAS[activa ? 'metaActiva' : 'meta']
    : CAJAS[activa ? 'activa' : 'normal']
  const colorRotulo = meta && !activa ? 'text-niebla' : 'text-oro'

  return (
    <li
      aria-current={activa ? 'step' : undefined}
      style={{
        left: `calc((100% - ${largo}px) / 2 + ${indice * PASO - ANCHO / 2}px)`,
        width: ANCHO,
      }}
      className="absolute inset-y-0 snap-center"
    >
      <div
        onClick={alTocar}
        style={{ bottom: ALTO - y + SOBRE_EL_SOL }}
        className={`absolute inset-x-0 cursor-pointer rounded-[10px] border px-3 py-2.5 transition-colors ${caja}`}
      >
        <p
          className={`font-titulo text-xs leading-snug font-bold tracking-[0.12em] text-balance uppercase ${
            activa && !meta ? '' : colorRotulo
          }`}
        >
          {rotulo}
        </p>
        <p className="mt-1 line-clamp-4 leading-snug font-bold wrap-anywhere">
          {titulo}
        </p>
        {detalle && (
          <p
            className={`mt-0.5 line-clamp-2 text-[0.8125rem] leading-snug wrap-anywhere ${
              activa ? '' : 'text-niebla'
            }`}
          >
            {detalle}
          </p>
        )}
      </div>
      <div style={{ top: y }} className="absolute left-1/2 -translate-1/2">
        <SolParada pasada={pasada} />
      </div>
    </li>
  )
}

export default Parada
