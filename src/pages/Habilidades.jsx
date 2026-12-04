import { lazy, Suspense } from 'react'
import Esqueleto from '../components/estados/Esqueleto'
import PaginaSeccion from '../components/PaginaSeccion'
import { SECCIONES } from '../data/secciones'
import { useTextos } from '../lib/useIdioma'

// Se descarga aparte: trae Supabase, que pesa, y la página no debe esperarlo.
const SolTecnicas = lazy(() => import('../components/SolTecnicas'))

function Habilidades() {
  return (
    <PaginaSeccion id="habilidades">
      <div className="relative w-full max-w-7xl">
        <p className="max-w-2xl text-lg">{useTextos().habilidades.intro}</p>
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
