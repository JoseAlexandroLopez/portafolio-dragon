import { lazy, Suspense } from 'react'
import Esqueleto from '../components/estados/Esqueleto'
import PaginaSeccion from '../components/PaginaSeccion'
import { SECCIONES } from '../data/secciones'
import { useIdioma } from '../lib/useIdioma'

// Se descarga aparte: trae Supabase, que pesa, y la página no debe esperarlo.
const SolTecnicas = lazy(() => import('../components/SolTecnicas'))

const INTRO = {
  es: 'Cada llama es un área de la Ingeniería de Sistemas e Informática. Su largo muestra qué tan hondo la domino. Toca una para ver herramientas y proyectos.',
  en: 'Each flame is an area of Systems and Computer Engineering. Its length shows how deep I go. Tap one to see tools and projects.',
}

function Habilidades() {
  return (
    <PaginaSeccion id="habilidades">
      <div className="relative w-full max-w-7xl">
        <p className="max-w-2xl text-lg">{INTRO[useIdioma()]}</p>
        <p
          aria-hidden="true"
          className="absolute right-0 bottom-0 hidden font-titulo text-[9.375rem] leading-[0.8] font-bold text-transparent select-none [-webkit-text-stroke:2px_var(--color-sumi-3)] xl:block"
        >
          {SECCIONES.habilidades.numero}
        </p>
      </div>
      <Suspense fallback={<Esqueleto seccion="habilidades" />}>
        <SolTecnicas />
      </Suspense>
    </PaginaSeccion>
  )
}

export default Habilidades
