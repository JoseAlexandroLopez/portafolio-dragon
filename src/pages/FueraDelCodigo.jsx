import { lazy, Suspense } from 'react'
import Bloque from '../components/Bloque'
import Boton from '../components/Boton'
import Esqueleto from '../components/estados/Esqueleto'
import Icono from '../components/Icono'
import PaginaSeccion from '../components/PaginaSeccion'
import { FUERA_DEL_CODIGO } from '../data/hobbies'
import { SECCIONES } from '../data/secciones'
import { useIdioma } from '../lib/useIdioma'
import { TOTAL_SECRETOS, useSecretos } from '../lib/useSecretos'

// Se descargan aparte: traen Supabase, que pesa, y la página no debe esperarlo.
const Hobbies = lazy(() => import('../components/hobbies/Hobbies'))
const Galeria = lazy(() => import('../components/hobbies/Galeria'))

function FueraDelCodigo() {
  const t = FUERA_DEL_CODIGO[useIdioma()]
  const hallados = useSecretos().length

  return (
    <>
      <PaginaSeccion id="fueraDelCodigo" chico>
        <div className="flex w-full max-w-7xl flex-wrap items-end justify-between gap-6">
          <p className="max-w-2xl text-lg">{t.intro}</p>
          <div className="flex flex-wrap gap-2.5 font-titulo font-semibold">
            <Boton to={`${SECCIONES.flox.ruta}#videos`} variante="secundario">
              {t.videos} <Icono nombre="siguiente" />
            </Boton>
            <p className="flex min-h-11 items-center rounded-lg border border-dashed border-oro px-4 py-2 text-oro">
              {t.secretos(hallados, TOTAL_SECRETOS)}
            </p>
          </div>
        </div>
        <Suspense fallback={<Esqueleto seccion="hobbies" />}>
          <Hobbies />
        </Suspense>
      </PaginaSeccion>

      <Bloque
        id="galeria"
        nivel="h2"
        icono="cuadro"
        etiqueta={t.galeria.etiqueta}
        titulo={t.galeria.titulo}
      >
        <Suspense fallback={<Esqueleto seccion="obras" />}>
          <Galeria />
        </Suspense>
      </Bloque>
    </>
  )
}

export default FueraDelCodigo
