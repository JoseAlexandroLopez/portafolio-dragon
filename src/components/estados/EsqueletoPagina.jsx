import { useLayoutEffect } from 'react'
import { SECCIONES } from '../../data/secciones'
import { desplazarA } from '../../lib/desplazar'
import { paginaDe } from '../../lib/paginas'
import Marco from '../Marco'
import Esqueleto from './Esqueleto'

// El fondo de cada página. El detalle de un proyecto es parte de Proyectos.
const DE_PAPEL = { proyecto: SECCIONES.proyectos.papel }

// Silueta de una página mientras se descarga. Si tarda muy poco, no se ve.
function EsqueletoPagina({ ruta, arriba }) {
  const id = paginaDe(ruta)

  // Empieza desde arriba, como la página que viene.
  useLayoutEffect(() => {
    if (arriba) desplazarA(0)
  }, [arriba])

  return (
    <Marco papel={DE_PAPEL[id] ?? SECCIONES[id]?.papel}>
      <div className="flex w-full flex-col gap-8 motion-safe:animate-aparecer-luego">
        <div aria-hidden="true" className="flex flex-col gap-6">
          <div className="h-4 w-44 max-w-full rounded-full bg-current/12" />
          <div className="h-12 w-120 max-w-full rounded-lg bg-current/12" />
        </div>
        <Esqueleto seccion={id} />
      </div>
    </Marco>
  )
}

export default EsqueletoPagina
