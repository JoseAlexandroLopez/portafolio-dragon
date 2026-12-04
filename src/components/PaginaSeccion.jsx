import { SECCIONES } from '../data/secciones'
import { useTextos } from '../lib/useIdioma'
import Pagina from './Pagina'

// Llena <Pagina> con los datos de una sección: los de data/secciones.js y sus textos.
function PaginaSeccion({ id, children, ...props }) {
  const { icono, numero, papel } = SECCIONES[id]
  const { nombre, titulo, pestana, descripcion } = useTextos().secciones[id]

  return (
    <Pagina
      icono={icono}
      numero={numero}
      etiqueta={nombre}
      titulo={titulo}
      pestana={pestana}
      descripcion={descripcion}
      papel={papel}
      {...props}
    >
      {children}
    </Pagina>
  )
}

export default PaginaSeccion
