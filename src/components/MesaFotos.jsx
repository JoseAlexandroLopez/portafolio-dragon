import { lazy, Suspense } from 'react'
import Esqueleto from './estados/Esqueleto'

// Se descarga aparte: trae Supabase, que pesa, y la página no debe esperarlo.
const MontonFotos = lazy(() => import('./MontonFotos'))

// Mesa oscura con un montón de fotos. Se pasan deslizando o tocando la de arriba,
// con los botones o con las flechas del teclado.
// "lugar" es una clave de LUGARES_FOTO.
function MesaFotos({ lugar }) {
  return (
    <div className="flex min-h-120 w-full min-w-0 items-center overflow-hidden rounded-[20px] bg-sumi text-washi [--foco:var(--color-oro)] sm:min-h-150">
      <Suspense fallback={<Esqueleto seccion="fotos" />}>
        <MontonFotos lugar={lugar} />
      </Suspense>
    </div>
  )
}

export default MesaFotos
