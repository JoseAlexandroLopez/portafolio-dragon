import { useEffect } from 'react'
import { Link } from 'react-router'
import { IDIOMA } from '../../data/idiomaPanel'

const PANEL = { es: 'La guarida', en: 'The lair' }

// Cabecera de cada página del panel. También cambia el título de la pestaña.
// "padre" ({ ruta, nombre }) agrega un enlace de vuelta y "acciones", botones a la derecha.
function PaginaPanel({ titulo, padre, acciones, children }) {
  const panel = PANEL[IDIOMA]

  useEffect(() => {
    document.title = `${titulo} · ${panel}`
  }, [titulo, panel])

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="font-titulo text-sm font-semibold text-niebla">
            {padre ? (
              <Link
                to={padre.ruta}
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-oro"
              >
                {padre.nombre}
              </Link>
            ) : (
              panel
            )}{' '}
            / {titulo}
          </p>
          <h1 className="mt-1 text-[2rem] leading-tight font-bold wrap-anywhere">
            {titulo}
          </h1>
        </div>
        {acciones && <div className="flex flex-wrap gap-3">{acciones}</div>}
      </div>
      <div className="mt-6 flex flex-col items-start gap-6">{children}</div>
    </>
  )
}

export default PaginaPanel
