import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { IDIOMA, SECCIONES } from '../data/secciones'
import Icono from './Icono'

const LISTA = Object.values(SECCIONES)
const CLAVE = 'dragon-visitadas'
const TITULO_NAV = { es: 'Secciones', en: 'Sections' }

function leerVisitadas() {
  try {
    const guardadas = JSON.parse(sessionStorage.getItem(CLAVE))
    return Array.isArray(guardadas) ? guardadas : []
  } catch {
    return []
  }
}

// Recuerda las secciones vistas hasta que se cierra la pestaña.
function useVisitadas() {
  const { pathname } = useLocation()
  const [visitadas, setVisitadas] = useState(leerVisitadas)
  const ruta = pathname.replace(/\/+$/, '') || '/'

  if (LISTA.some((s) => s.ruta === ruta) && !visitadas.includes(ruta)) {
    setVisitadas([...visitadas, ruta])
  }

  useEffect(() => {
    try {
      sessionStorage.setItem(CLAVE, JSON.stringify(visitadas))
    } catch {
      // Sin almacenamiento, solo se recuerda hasta recargar.
    }
  }, [visitadas])

  return visitadas
}

const ESTILOS = {
  activa: {
    icono: 'text-bermellon',
    rombo: 'scale-125 border-bermellon bg-bermellon',
  },
  visitada: { icono: 'text-washi', rombo: 'border-washi bg-washi' },
  pendiente: { icono: 'text-niebla', rombo: 'border-niebla bg-sumi' },
}

function Enlace({ seccion, visitada }) {
  const { ruta, numero, icono, nombre } = seccion
  const texto = numero ? `${numero} · ${nombre[IDIOMA]}` : nombre[IDIOMA]

  return (
    // NavLink pone aria-current="page" en la sección activa.
    <NavLink
      to={ruta}
      end
      aria-label={texto}
      className="group relative flex size-full flex-col items-center justify-center gap-2 -outline-offset-2! md:flex-row md:justify-start md:gap-3 md:px-4"
    >
      {({ isActive }) => {
        const estado = isActive ? 'activa' : visitada ? 'visitada' : 'pendiente'
        return (
          <>
            <span
              className={`size-2.5 shrink-0 rotate-45 border-2 transition-transform md:size-3 ${ESTILOS[estado].rombo}`}
            />
            <Icono
              nombre={icono}
              tamano={20}
              className={ESTILOS[estado].icono}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-full ml-2 hidden rounded-lg border border-linea bg-sumi-2 px-3 py-1 font-titulo text-sm whitespace-nowrap text-washi md:group-hover:block md:group-focus-visible:block"
            >
              {texto}
            </span>
          </>
        )
      }}
    </NavLink>
  )
}

// Columna a la izquierda; por debajo de 768 px, barra inferior.
function ColumnaDragon() {
  const visitadas = useVisitadas()

  return (
    <nav
      aria-label={TITULO_NAV[IDIOMA]}
      className="fixed inset-x-0 bottom-0 z-10 border-t border-linea bg-sumi pb-[env(safe-area-inset-bottom)] md:top-19 md:right-auto md:w-20 md:border-t-0 md:border-r md:py-4"
    >
      <ul className="relative flex h-16 md:h-full md:flex-col md:justify-center md:before:absolute md:before:inset-y-0 md:before:left-[21px] md:before:w-0.5 md:before:bg-linea">
        {LISTA.map((seccion) => (
          <li key={seccion.ruta} className="min-w-0 flex-1 md:max-h-16">
            <Enlace
              seccion={seccion}
              visitada={visitadas.includes(seccion.ruta)}
            />
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default ColumnaDragon
