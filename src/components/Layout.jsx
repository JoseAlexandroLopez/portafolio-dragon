import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  MotionConfig,
} from 'motion/react'
import { useLocation, useNavigationType, useOutlet } from 'react-router'
import { SECRETOS } from '../data/secretos'
import { usePosicionesPropias } from '../lib/useDesplazamiento'
import { useKonami } from '../lib/useKonami'
import { descubrirSecreto } from '../lib/useSecretos'
import AnuncioPagina from './AnuncioPagina'
import ColumnaDragon from './ColumnaDragon'
import Encabezado from './Encabezado'
import SaltarAlContenido from './SaltarAlContenido'
import TransicionPagina from './TransicionPagina'

// Las páginas de una misma sección comparten transición: entre /proyectos y un
// expediente no hay fundido, porque ahí viaja la portada.
const seccionDe = (pathname) => pathname.split('/')[1] || 'inicio'

function Layout() {
  const ubicacion = useLocation()
  const tipo = useNavigationType()
  const pagina = useOutlet()
  usePosicionesPropias()
  useKonami(() => descubrirSecreto(SECRETOS.konami))

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="flex min-h-svh flex-col">
          <SaltarAlContenido />
          <Encabezado />
          <ColumnaDragon />
          <main
            id="contenido"
            tabIndex={-1}
            className="flex flex-1 scroll-mt-19 flex-col pb-16 outline-none! lg:pb-0 lg:pl-20"
          >
            <AnimatePresence mode="wait">
              <TransicionPagina
                key={seccionDe(ubicacion.pathname)}
                ubicacion={ubicacion}
                tipo={tipo}
              >
                {pagina}
              </TransicionPagina>
            </AnimatePresence>
          </main>
          <AnuncioPagina />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}

export default Layout
