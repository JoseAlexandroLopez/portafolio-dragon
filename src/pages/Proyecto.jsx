import { useParams } from 'react-router'
import Boton from '../components/Boton'
import EstadoError from '../components/estados/EstadoError'
import Esqueleto from '../components/estados/Esqueleto'
import Icono from '../components/Icono'
import Pagina from '../components/Pagina'
import DetalleExpediente from '../components/proyectos/DetalleExpediente'
import { SECCIONES } from '../data/secciones'
import { useProyecto } from '../lib/useDatos'
import { useT, useTextos } from '../lib/useIdioma'

// Detalle de un proyecto: /proyectos/:slug
function Proyecto() {
  const { slug } = useParams()
  const { data, isPending, isLoadingError, refetch } = useProyecto(slug)
  const textos = useTextos()
  const t = textos.proyectos
  const texto = useT(data)
  const { icono, numero, ruta } = SECCIONES.proyectos
  const { nombre, descripcion } = textos.secciones.proyectos
  const noEsta = !isPending && !isLoadingError && !data

  return (
    <Pagina
      icono={icono}
      numero={numero}
      etiqueta={nombre}
      titulo={noEsta ? t.noEsta : texto('titulo') || t.expediente}
      descripcion={texto('resumen') || descripcion}
      chico
      papel
    >
      {isPending && <Esqueleto seccion="proyecto" />}
      {isLoadingError && <EstadoError alReintentar={refetch} />}
      {noEsta && <p className="max-w-prose text-xl">{t.noEstaTexto}</p>}
      {data && <DetalleExpediente proyecto={data} />}
      <Boton variante="secundario" to={ruta}>
        <Icono nombre="anterior" /> {t.volver}
      </Boton>
    </Pagina>
  )
}

export default Proyecto
