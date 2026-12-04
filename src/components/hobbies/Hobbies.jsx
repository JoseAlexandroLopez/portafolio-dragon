import { JUEGOS } from '../../data/hobbies'
import { enIdioma } from '../../lib/enIdioma'
import { repartirHobbies } from '../../lib/repartoHobbies'
import { urlArchivo } from '../../lib/urlArchivo'
import { useFotos, useHobbies, useObras } from '../../lib/useDatos'
import { useIdioma, useTextos } from '../../lib/useIdioma'
import Aparece from '../Aparece'
import Deslizador from '../Deslizador'
import Esqueleto from '../estados/Esqueleto'
import TarjetaFoto from '../TarjetaFoto'
import TarjetaHobby from '../TarjetaHobby'
import Ajedrez from './Ajedrez'
import Basquet from './Basquet'
import Box from './Box'
import Raspa from './Raspa'
import TarjetaJuego from './TarjetaJuego'

const MINIJUEGOS = {
  pincel: Raspa,
  torre: Ajedrez,
  balon: Basquet,
  guante: Box,
}

const NADA = []

// Un juego con lo que haya en el panel. Lo que falte sale de src/i18n.
function Juego({ juego, hobby, foto, obras }) {
  const idioma = useIdioma()
  const t = useTextos().hobbies.juegos[juego.icono]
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
  const { momentos } = useTextos().hobbies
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
          <Aparece key={juego.icono} className="grid min-w-0 grid-cols-1">
            <Juego juego={juego} hobby={hobby} foto={foto} obras={pinturas} />
          </Aparece>
        ))}
        {otrosHobbies.map((hobby) => (
          <Aparece key={hobby.id} className="grid min-w-0 grid-cols-1">
            <TarjetaHobby hobby={hobby} idioma={idioma} nivel="h2" />
          </Aparece>
        ))}
      </div>
      {otrasFotos.length > 0 && (
        <Deslizador
          intro={momentos.intro}
          anterior={momentos.anterior}
          siguiente={momentos.siguiente}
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
