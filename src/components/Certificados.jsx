import { lazy, Suspense } from 'react'
import { SECCIONES } from '../data/secciones'
import { useIdioma } from '../lib/useIdioma'
import Bloque from './Bloque'
import Esqueleto from './estados/Esqueleto'

// Se descarga aparte: trae Supabase, que pesa, y la página no debe esperarlo.
const LibroSellos = lazy(() => import('./certificados/LibroSellos'))

// Sección dentro de Trayectoria: /trayectoria#certificados
function Certificados() {
  const idioma = useIdioma()
  const { ancla, icono, numero, nombre, titulo, papel } = SECCIONES.certificados

  return (
    <Bloque
      id={ancla}
      nivel="h2"
      icono={icono}
      numero={numero}
      etiqueta={nombre[idioma]}
      titulo={titulo[idioma]}
      papel={papel}
    >
      <Suspense fallback={<Esqueleto seccion="certificados" />}>
        <LibroSellos />
      </Suspense>
    </Bloque>
  )
}

export default Certificados
