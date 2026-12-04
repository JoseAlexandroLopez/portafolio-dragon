import Boton from '../../components/Boton'
import PaginaPanel from '../../components/guarida/PaginaPanel'
import { RUTAS_GUARIDA } from '../../data/guarida'
import { IDIOMA } from '../../data/idiomaPanel'

const TEXTOS = {
  es: {
    titulo: 'Página no encontrada',
    parrafo: 'Esta página del panel no existe.',
    boton: 'Ir al resumen',
  },
  en: {
    titulo: 'Page not found',
    parrafo: 'This panel page does not exist.',
    boton: 'Go to overview',
  },
}

function PanelNoEncontrado() {
  const t = TEXTOS[IDIOMA]

  return (
    <PaginaPanel titulo={t.titulo}>
      <p className="text-lg">{t.parrafo}</p>
      <Boton to={RUTAS_GUARIDA.panel}>{t.boton}</Boton>
    </PaginaPanel>
  )
}

export default PanelNoEncontrado
