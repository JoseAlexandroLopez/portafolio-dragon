import { lazy, Suspense } from 'react'
import { useIdioma } from '../../lib/useIdioma'
import { usePressHold } from '../../lib/usePressHold'
import {
  descubrirSecreto,
  SECRETOS,
  TOTAL_SECRETOS,
} from '../../lib/useSecretos'
import Icono from '../Icono'
import BotonDespertar from './BotonDespertar'

// Se descarga aparte: trae Supabase, que pesa, y el hero no debe esperarlo.
const RetratoFoto = lazy(() => import('./RetratoFoto'))

const MS_DESPERTAR = 1200

const TEXTOS = {
  es: {
    despierto: 'El dragón despierto delante del sol bermellón',
    dormido: 'El dragón dormido, apenas visible',
    soyYo: 'Este soy yo',
    secreto: (n, total) => `Rugido desbloqueado · secreto ${n} de ${total}`,
  },
  en: {
    despierto: 'The dragon awake in front of the vermilion sun',
    dormido: 'The dragon asleep, barely visible',
    soyYo: 'This is me',
    secreto: (n, total) => `Roar unlocked · secret ${n} of ${total}`,
  },
}

// Los dos logos tienen márgenes distintos: con estas medidas coinciden trazo a trazo.
const FANTASMA = 'top-[-1.19%] left-[-1.27%] w-[82.31%]'
const COLOR = 'top-0 left-0 w-[81.03%]'
const DRAGON =
  'absolute h-auto max-w-none transition-opacity duration-500 ease-out select-none'

// El dragón y el sol atrás, el retrato adelante y el botón para despertarlo.
// Las posiciones van en porcentaje: la escena se achica entera.
function EscenaDragon() {
  const t = TEXTOS[useIdioma()]
  const { progreso, gestos } = usePressHold(MS_DESPERTAR, () =>
    descubrirSecreto(SECRETOS.despertar),
  )
  const despierto = progreso === 1

  return (
    <div className="relative isolate mx-auto aspect-580/620 w-full max-w-105 xl:max-w-145">
      <div role="img" aria-label={despierto ? t.despierto : t.dormido}>
        <img
          src="/marca/una-tinta-washi.svg"
          alt=""
          width="427"
          height="485"
          draggable={false}
          className={`${DRAGON} ${FANTASMA} ${despierto ? 'opacity-0' : 'opacity-14'}`}
        />
        <img
          src="/marca/isotipo-oscuro.svg"
          alt=""
          width="421"
          height="473"
          draggable={false}
          className={`${DRAGON} ${COLOR} ${despierto ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>

      <div className="absolute right-0 bottom-0 aspect-330/440 w-[56.9%]">
        <Suspense fallback={null}>
          <RetratoFoto />
        </Suspense>
      </div>

      <p className="absolute right-[1.4%] bottom-[61%] flex rotate-6 items-center gap-1.5 rounded-md bg-oro px-3 py-2 font-titulo text-xs leading-none font-bold tracking-[0.14em] text-sumi uppercase sm:text-[0.8125rem]">
        {t.soyYo}
        <Icono nombre="abajo" tamano={14} />
      </p>

      <BotonDespertar
        progreso={progreso}
        gestos={gestos}
        className="absolute bottom-0 left-0"
      />

      <div aria-live="polite" className="absolute top-0 left-0">
        {despierto && (
          <p className="rounded-lg bg-oro px-3.5 py-2.5 font-titulo text-[0.8125rem] leading-tight font-bold text-sumi motion-safe:animate-aparecer">
            {t.secreto(SECRETOS.despertar, TOTAL_SECRETOS)}
          </p>
        )}
      </div>
    </div>
  )
}

export default EscenaDragon
