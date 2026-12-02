import { useId } from 'react'
import { useIdioma } from '../../lib/useIdioma'

const TEXTOS = {
  es: { foto: '[Tu foto]', pista: 'recortada, sin fondo, de pecho para arriba' },
  en: { foto: '[Your photo]', pista: 'cut out, no background, chest up' },
}

// Ocupa el lugar del retrato mientras no haya uno.
function Silueta() {
  const t = TEXTOS[useIdioma()]
  const rayas = useId()

  return (
    <>
      <svg viewBox="0 0 330 440" aria-hidden="true" className="size-full">
        <defs>
          <pattern
            id={rayas}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="10" height="20" className="fill-sumi-3" />
            <rect x="10" width="10" height="20" className="fill-sumi-2" />
          </pattern>
        </defs>
        <g
          fill={`url(#${rayas})`}
          strokeWidth="2"
          strokeDasharray="6 6"
          className="stroke-piedra"
        >
          <path d="M8 440C8 330 70 272 165 272S322 330 322 440Z" />
          <rect x="138" y="200" width="54" height="80" />
          <ellipse cx="165" cy="142" rx="66" ry="82" />
        </g>
      </svg>
      <div className="absolute inset-x-[14%] bottom-[5%] text-center">
        <p className="font-titulo text-[0.8125rem] font-bold tracking-[0.16em] uppercase xl:text-[0.9375rem]">
          {t.foto}
        </p>
        <p className="text-xs leading-snug text-balance text-niebla xl:text-[0.8125rem]">
          {t.pista}
        </p>
      </div>
    </>
  )
}

export default Silueta
