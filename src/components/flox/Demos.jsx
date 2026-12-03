import { Link } from 'react-router'
import { FLOX } from '../../data/flox'
import { rutaProyecto } from '../../data/secciones'
import { useProyectos } from '../../lib/useDatos'
import { useIdioma } from '../../lib/useIdioma'
import Deslizador from '../Deslizador'
import EstadoError from '../estados/EstadoError'
import EstadoVacio from '../estados/EstadoVacio'
import Esqueleto from '../estados/Esqueleto'
import TarjetaExpediente from '../TarjetaExpediente'

const TEXTOS = {
  es: { anterior: 'Demos anteriores', siguiente: 'Demos siguientes' },
  en: { anterior: 'Previous demos', siguiente: 'Next demos' },
}

// Una demo de FLOX: su rol nombra a FLOX ("Fundador de FLOX") y es de tipo Demo
// o tiene una demo en vivo.
function esDemoDeFlox({ tipo, rol_es: rol, demo_url: demo }) {
  return /\bflox\b/i.test(rol ?? '') && (tipo === 'demo' || Boolean(demo))
}

// Demos publicadas en Proyectos. Cada una abre su expediente.
function Demos() {
  const idioma = useIdioma()
  const { data, isPending, isLoadingError, refetch } = useProyectos()

  if (isPending) return <Esqueleto seccion="demos" />
  if (isLoadingError) return <EstadoError alReintentar={refetch} />

  const demos = data.filter(esDemoDeFlox)
  if (demos.length === 0) return <EstadoVacio seccion="proyectos" papel />
  return (
    <Deslizador intro={FLOX[idioma].demos.intro} {...TEXTOS[idioma]}>
      {demos.map((proyecto) => (
        <li key={proyecto.id} className="max-w-full shrink-0 snap-start">
          <Link
            to={rutaProyecto(proyecto.slug)}
            className="block rounded-2xl transition-transform motion-safe:hover:-translate-y-1"
          >
            <TarjetaExpediente proyecto={proyecto} idioma={idioma} />
          </Link>
        </li>
      ))}
    </Deslizador>
  )
}

export default Demos
