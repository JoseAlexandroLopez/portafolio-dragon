import { useIdioma } from '../../lib/useIdioma'

const TEXTOS = {
  es: {
    dormido: {
      texto: 'Mantén',
      pista: 'para despertar',
      etiqueta: 'Mantén para despertar al dragón que está detrás de mí',
    },
    despierto: {
      texto: 'Despierto',
      pista: 'toca para dormirlo',
      etiqueta: 'Despierto: toca para dormirlo otra vez',
    },
  },
  en: {
    dormido: {
      texto: 'Hold',
      pista: 'to wake it',
      etiqueta: 'Hold to wake it: the dragon behind me',
    },
    despierto: {
      texto: 'Awake',
      pista: 'tap to let it sleep',
      etiqueta: 'Awake: tap to let it sleep again',
    },
  },
}

const RADIO = 58
const C = 2 * Math.PI * RADIO
const ANILLO = { cx: 66, cy: 66, r: RADIO, fill: 'none', strokeWidth: 6 }

// "progreso" y "gestos" vienen de usePressHold.
function BotonDespertar({ progreso, gestos, className = '' }) {
  const despierto = progreso === 1
  const t = TEXTOS[useIdioma()][despierto ? 'despierto' : 'dormido']

  return (
    <button
      type="button"
      aria-label={t.etiqueta}
      className={`flex size-28 cursor-pointer touch-manipulation flex-col items-center justify-center gap-1 rounded-full bg-sumi-2 select-none [-webkit-touch-callout:none] xl:size-33 ${className}`}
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
      </span>
      <span className="relative max-w-20 text-xs leading-tight text-niebla">
        {t.pista}
      </span>
    </button>
  )
}

export default BotonDespertar
