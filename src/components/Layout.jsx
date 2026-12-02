import { Outlet } from 'react-router'
import { IDIOMA } from '../data/secciones'
import ColumnaDragon from './ColumnaDragon'
import Encabezado from './Encabezado'

const SALTAR = { es: 'Saltar al contenido', en: 'Skip to content' }

function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#contenido"
        className="fixed top-4 left-4 z-30 inline-flex min-h-11 -translate-y-24 items-center rounded-lg bg-bermellon px-6 font-titulo font-semibold text-sumi focus:translate-y-0"
      >
        {SALTAR[IDIOMA]}
      </a>
      <Encabezado />
      <ColumnaDragon />
      <main
        id="contenido"
        tabIndex={-1}
        className="flex flex-1 scroll-mt-19 flex-col pb-16 outline-none! md:pb-0 md:pl-20"
      >
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
