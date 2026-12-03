import { FUERA_DEL_CODIGO, JUEGOS } from '../../data/hobbies'
import { enIdioma } from '../../lib/enIdioma'
import { repartirHobbies } from '../../lib/repartoHobbies'
import { urlArchivo } from '../../lib/urlArchivo'
import { useFotos, useHobbies, useObras } from '../../lib/useDatos'
import { useIdioma } from '../../lib/useIdioma'
import Deslizador from '../Deslizador'
import Esqueleto from '../estados/Esqueleto'
import TarjetaFoto from '../TarjetaFoto'
import TarjetaHobby from '../TarjetaHobby'
import Ajedrez from './Ajedrez'
import Basquet from './Basquet'
import Box from './Box'
import Raspa from './Raspa'
import TarjetaJuego from './TarjetaJuego'

const TEXTOS = {
  es: { anterior: 'Fotos anteriores', siguiente: 'Fotos siguientes' },
  en: { anterior: 'Previous photos', siguiente: 'Next photos' },
}

const MINIJUEGOS = {
  pincel: Raspa,
  torre: Ajedrez,
  balon: Basquet,
  guante: Box,
}

const NADA = []

// Un juego con lo que haya en el panel. Lo que falte sale de data/hobbies.js.
function Juego({ juego, hobby, foto, obras }) {
  const idioma = useIdioma()
  const t = juego[idioma]
  const Minijuego = MINIJUEGOS[juego.icono]
  const props = {
    texto: (hobby && enIdioma(hobby, 'descripcion', idioma)) || t.texto,
    reto: t.reto,
  }
  let portada = foto

  if (Minijuego === Raspa) {
    // Debajo de la tinta van las obras. Si no hay, la foto.
    props.cuadros = obras.map((obra) => ({
      src: urlArchivo('obras', obra.imagen_path),
      titulo: enIdioma(obra, 'titulo', idioma),
    }))
    if (props.cuadros.length === 0 && foto) {
      const src = urlArchivo('fotos', foto.imagen_path)
      props.cuadros = [{ src, titulo: enIdioma(foto, 'pie', idioma) }]
      portada = null
    }
  }

  return (
    <TarjetaJuego
      icono={juego.icono}
      nombre={(hobby && enIdioma(hobby, 'titulo', idioma)) || t.nombre}
      titulo={t.titulo}
      foto={portada}
      color={Minijuego === Box ? 'bermellon' : 'papel'}
    >
      <Minijuego {...props} />
    </TarjetaJuego>
  )
}

// Los minijuegos. Si no hay conexión, se juegan igual.
function Hobbies() {
  const idioma = useIdioma()
  const hobbies = useHobbies()
  const fotos = useFotos('hobbies')
  const obras = useObras()

  if (hobbies.isLoading || fotos.isLoading || obras.isLoading) {
    return <Esqueleto seccion="hobbies" />
  }

  const { reparto, otrosHobbies, otrasFotos } = repartirHobbies(
    JUEGOS,
    hobbies.data ?? NADA,
    fotos.data ?? NADA,
  )
  const pinturas = (obras.data ?? NADA).filter((o) => o.tipo !== 'foto')

  return (
    <div className="flex w-full max-w-7xl min-w-0 flex-col gap-10">
      <div className="-mx-3 grid gap-5.5 sm:mx-0 xl:grid-cols-2">
        {reparto.map(({ juego, hobby, foto }) => (
          <Juego
            key={juego.icono}
            juego={juego}
            hobby={hobby}
            foto={foto}
            obras={pinturas}
          />
        ))}
        {otrosHobbies.map((hobby) => (
          <TarjetaHobby key={hobby.id} hobby={hobby} idioma={idioma} />
        ))}
      </div>
      {otrasFotos.length > 0 && (
        <Deslizador
          intro={FUERA_DEL_CODIGO[idioma].momentos}
          {...TEXTOS[idioma]}
        >
          {otrasFotos.map((foto) => (
            <li key={foto.id} className="w-70 max-w-full shrink-0 snap-start">
              <TarjetaFoto foto={foto} idioma={idioma} />
            </li>
          ))}
        </Deslizador>
      )}
    </div>
  )
}

export default Hobbies
