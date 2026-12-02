import { useParams } from 'react-router'
import Boton from '../components/Boton'
import EstadoError from '../components/estados/EstadoError'
import Esqueleto from '../components/estados/Esqueleto'
import Icono from '../components/Icono'
import Pagina from '../components/Pagina'
import DetalleExpediente from '../components/proyectos/DetalleExpediente'
import { SECCIONES } from '../data/secciones'
import { useProyecto } from '../lib/useDatos'
import { useIdioma, useT } from '../lib/useIdioma'

const TEXTOS = {
  es: {
    expediente: 'Expediente',
    volver: 'Todos los expedientes',
    noEsta: 'Este expediente no existe',
    noEstaTexto: 'O el dragón todavía lo guarda bajo llave. Mira los que ya abrí.',
  },
  en: {
    expediente: 'Case file',
    volver: 'All case files',
    noEsta: 'This case file does not exist',
    noEstaTexto: 'Or the dragon still keeps it locked. See the ones I have opened.',
  },
}

// Detalle de un proyecto: /proyectos/:slug
function Proyecto() {
  const { slug } = useParams()
  const { data, isPending, isLoadingError, refetch } = useProyecto(slug)
  const idioma = useIdioma()
  const t = TEXTOS[idioma]
  const titulo = useT(data)('titulo')
  const { icono, numero, nombre, ruta } = SECCIONES.proyectos
  const noEsta = !isPending && !isLoadingError && !data

  return (
    <Pagina
      icono={icono}
      numero={numero}
      etiqueta={nombre[idioma]}
      titulo={noEsta ? t.noEsta : titulo || t.expediente}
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
