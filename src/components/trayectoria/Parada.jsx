import { alturaDe, ALTO, PASO } from '../../lib/sendero'

const ANCHO = 208
const SOBRE_EL_SOL = 46 // espacio entre el sol y la tarjeta
const RAYOS = Array.from({ length: 8 }, (_, i) => i * 45)

// "encendida": el dragón ya llegó. "activa": es la última a la que llegó.
const CAJAS = {
  activa: 'border-bermellon bg-sumi text-sumi',
  encendida: 'border-oro bg-sumi',
  apagada: 'border-linea bg-sumi',
  meta: 'border-dashed border-piedra bg-sumi',
  metaActiva: 'border-dashed border-oro bg-sumi',
}

function cajaDe({ meta, activa, encendida }) {
  if (meta) return CAJAS[activa ? 'metaActiva' : 'meta']
  if (activa) return CAJAS.activa
  return CAJAS[encendida ? 'encendida' : 'apagada']
}

function Rayos({ desde, hasta }) {
  return RAYOS.map((giro) => (
    <path key={giro} d={`M0 ${-desde}V${-hasta}`} transform={`rotate(${giro})`} />
  ))
}

// Apagado es solo el contorno. Al encenderse crece el sol bermellón y, con el
// dragón delante, sus rayos asoman alrededor.
function SolParada({ encendida, activa }) {
  const escala = activa ? 'scale-100' : encendida ? 'scale-55' : 'scale-0'

  return (
    <svg
      viewBox="-46 -46 92 92"
      width="92"
      height="92"
      aria-hidden="true"
      strokeWidth="2"
      strokeLinecap="round"
      className="stroke-oro"
    >
      <Rayos desde={13} hasta={17} />
      <circle r="9" className="fill-sumi" />
      <g
        className={`transition-[scale,opacity] duration-300 ease-out ${escala} ${
          encendida ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <circle r="24" strokeWidth="3" className="fill-bermellon" />
        <g strokeWidth="4">
          <Rayos desde={34} hasta={43} />
        </g>
      </g>
    </svg>
  )
}

// Una etapa sobre el sendero: un sol y su tarjeta encima.
// "meta" es la última parada, la que todavía no llega.
function Parada({
  indice,
  activa,
  encendida,
  meta,
  rotulo,
  titulo,
  detalle,
  alTocar,
}) {
  const y = alturaDe(indice)
  const pintada = activa && !meta
  const apagada = meta ? !activa : !encendida
  const colorRotulo = apagada ? 'text-niebla' : 'text-oro'

  return (
    <li
      aria-current={activa ? 'step' : undefined}
      style={{ left: indice * PASO - ANCHO / 2, width: ANCHO }}
      className="absolute inset-y-0"
    >
      <div
        onClick={alTocar}
        style={{ bottom: ALTO - y + SOBRE_EL_SOL }}
        className={`absolute inset-x-0 isolate cursor-pointer overflow-hidden rounded-[10px] border px-3 py-2.5 ${cajaDe({ meta, activa, encendida })}`}
      >
        {!meta && (
          <span
            className={`absolute inset-0 -z-10 bg-bermellon transition-opacity duration-300 ${
              activa ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        <p
          className={`font-titulo text-xs leading-snug font-bold tracking-[0.12em] text-balance uppercase ${
            pintada ? '' : colorRotulo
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
              pintada ? '' : 'text-niebla'
            }`}
          >
            {detalle}
          </p>
        )}
      </div>
      <div style={{ top: y }} className="absolute left-1/2 -translate-1/2">
        <SolParada encendida={encendida} activa={activa} />
      </div>
    </li>
  )
}

export default Parada
