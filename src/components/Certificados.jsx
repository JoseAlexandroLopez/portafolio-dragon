import { lazy, Suspense } from 'react'
import { SECCIONES } from '../data/secciones'
import { useAvisarVista } from '../lib/useEnVista'
import { useTextos } from '../lib/useIdioma'
import Bloque from './Bloque'
import Esqueleto from './estados/Esqueleto'

// Se descarga aparte: trae Supabase, que pesa, y la página no debe esperarlo.
const LibroSellos = lazy(() => import('./certificados/LibroSellos'))

// Sección dentro de Trayectoria: /trayectoria#certificados
function Certificados() {
  const { ancla, icono, numero, papel } = SECCIONES.certificados
  const { nombre, titulo } = useTextos().secciones.certificados
  useAvisarVista(ancla)

  return (
    <Bloque
      id={ancla}
      nivel="h2"
      icono={icono}
      numero={numero}
      etiqueta={nombre}
      titulo={titulo}
      papel={papel}
    >
      <Suspense fallback={<Esqueleto seccion="certificados" />}>
        <LibroSellos />
      </Suspense>
    </Bloque>
  )
}

export default Certificados
