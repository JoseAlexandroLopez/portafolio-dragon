import { useTextos } from '../../lib/useIdioma'

const RADIO = 58
const C = 2 * Math.PI * RADIO
const ANILLO = { cx: 66, cy: 66, r: RADIO, fill: 'none', strokeWidth: 6 }

// "progreso" y "gestos" vienen de usePressHold.
function BotonDespertar({ progreso, gestos, className = '' }) {
  const despierto = progreso === 1
  const t = useTextos().inicio.boton[despierto ? 'despierto' : 'dormido']

  return (
    <button
      type="button"
      aria-label={t.etiqueta}
      className={`hundible flex size-28 cursor-pointer touch-manipulation flex-col items-center justify-center gap-1 rounded-full bg-sumi-2 select-none [-webkit-touch-callout:none] xl:size-33 ${className}`}
      {...gestos}
    >
      <svg
        viewBox="0 0 132 132"
        aria-hidden="true"
        className="absolute inset-0 -rotate-90"
      >
        <circle {...ANILLO} className="stroke-linea" />
        {progreso > 0 && (
          <circle
            {...ANILLO}
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progreso)}
            className={despierto ? 'stroke-oro' : 'stroke-bermellon'}
          />
        )}
      </svg>
      <span className="relative text-[0.8125rem] leading-none font-bold tracking-[0.06em] uppercase xl:text-[0.9375rem]">
        {t.texto}
      </span>{' '}
      <span className="relative max-w-20 font-texto text-xs leading-tight text-niebla">
        {t.pista}
      </span>
    </button>
  )
}

export default BotonDespertar
