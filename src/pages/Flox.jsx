import { lazy, Suspense } from 'react'
import Bloque from '../components/Bloque'
import Boton from '../components/Boton'
import EnlaceExterno from '../components/EnlaceExterno'
import Esqueleto from '../components/estados/Esqueleto'
import Lineas from '../components/flox/Lineas'
import TarjetaFlox from '../components/flox/TarjetaFlox'
import Icono from '../components/Icono'
import PaginaSeccion from '../components/PaginaSeccion'
import { ENLACES_FLOX, FLOX } from '../data/flox'
import { SECCIONES } from '../data/secciones'
import { useIdioma } from '../lib/useIdioma'

// Se descargan aparte: traen Supabase, que pesa, y la página no debe esperarlo.
const Videos = lazy(() => import('../components/flox/Videos'))
const Demos = lazy(() => import('../components/flox/Demos'))

function Flox() {
  const t = FLOX[useIdioma()]

  return (
    <>
      <PaginaSeccion id="flox" chico lado={<TarjetaFlox />}>
        <p className="max-w-2xl text-lg">{t.intro}</p>
        <div className="flex flex-wrap gap-3.5">
          <EnlaceExterno href={ENLACES_FLOX.web}>{t.visita}</EnlaceExterno>
          <EnlaceExterno href={ENLACES_FLOX.tiktok} variante="secundario">
            {t.verVideos}
          </EnlaceExterno>
        </div>
      </PaginaSeccion>

      <Bloque
        nivel="h2"
        icono="tablero"
        etiqueta={t.lineas.etiqueta}
        titulo={t.lineas.titulo}
      >
        <Lineas />
      </Bloque>

      <Bloque
        id="videos"
        nivel="h2"
        icono={SECCIONES.flox.icono}
        etiqueta={t.videos.etiqueta}
        titulo={t.videos.titulo}
      >
        <Suspense fallback={<Esqueleto seccion="videos" />}>
          <Videos />
        </Suspense>
      </Bloque>

      <Bloque
        id="demos"
        nivel="h2"
        icono={SECCIONES.proyectos.icono}
        etiqueta={t.demos.etiqueta}
        titulo={t.demos.titulo}
        papel
      >
        <Suspense fallback={<Esqueleto seccion="demos" />}>
          <Demos />
        </Suspense>
        <Boton to={SECCIONES.proyectos.ruta} variante="secundario">
          {t.demos.todos} <Icono nombre="siguiente" />
        </Boton>
      </Bloque>
    </>
  )
}

export default Flox
