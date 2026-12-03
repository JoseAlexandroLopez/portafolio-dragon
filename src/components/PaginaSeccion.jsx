import { IDIOMA, SECCIONES } from '../data/secciones'
import Pagina from './Pagina'

// Llena <Pagina> con los datos de una sección de src/data/secciones.js.
function PaginaSeccion({ id, children, ...props }) {
  const { icono, numero, nombre, titulo = nombre, tituloPestana, papel } =
    SECCIONES[id]

  return (
    <Pagina
      icono={icono}
      numero={numero}
      etiqueta={nombre[IDIOMA]}
      titulo={titulo[IDIOMA]}
      tituloPestana={tituloPestana?.[IDIOMA]}
      papel={papel}
      {...props}
    >
      {children}
    </Pagina>
  )
}

export default PaginaSeccion
