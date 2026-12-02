import { IDIOMA, SECCIONES } from '../data/secciones'
import Bloque from './Bloque'

// Sección dentro de Trayectoria: /trayectoria#certificados
function Certificados() {
  const { ancla, icono, numero, nombre, papel } = SECCIONES.certificados

  return (
    <Bloque
      id={ancla}
      nivel="h2"
      icono={icono}
      numero={numero}
      etiqueta={nombre[IDIOMA]}
      titulo={nombre[IDIOMA]}
      papel={papel}
    />
  )
}

export default Certificados
