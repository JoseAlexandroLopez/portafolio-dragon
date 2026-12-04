import Boton from '../components/Boton'
import Pagina from '../components/Pagina'
import { SECCIONES } from '../data/secciones'
import { useTextos } from '../lib/useIdioma'

function NoEncontrada() {
  const t = useTextos().noEncontrada

  return (
    <Pagina
      icono="montana"
      numero="404"
      etiqueta={t.etiqueta}
      titulo={t.titulo}
      descripcion={t.descripcion}
    >
      <p className="max-w-prose text-xl leading-[1.6]">{t.parrafo}</p>
      <Boton to={SECCIONES.inicio.ruta}>{t.boton}</Boton>
    </Pagina>
  )
}

export default NoEncontrada
