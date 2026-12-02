import { useIdioma } from '../../lib/useIdioma'
import Icono from '../Icono'

const OTRA = {
  icono: 'ojo',
  es: 'El dragón todavía está llenando esta escama.',
  en: 'The dragon is still filling in this scale.',
}

const FRASES = {
  proyectos: {
    icono: 'carpeta',
    es: 'El dragón todavía está sellando estos expedientes.',
    en: 'The dragon is still stamping these case files.',
  },
  habilidades: {
    icono: 'sol',
    es: 'Este sol todavía no sale. El dragón puso mal la alarma.',
    en: 'This sun has not risen yet. The dragon set the wrong alarm.',
  },
  trayectoria: {
    icono: 'montana',
    es: 'El dragón salió a explorar el camino. Ya vuelve con el mapa.',
    en: 'The dragon is out exploring the path. Back soon with the map.',
  },
  certificados: {
    icono: 'medalla',
    es: 'Al dragón se le secó la tinta de los sellos. Ya está trayendo más.',
    en: 'The dragon ran out of ink for the seals. More is on the way.',
  },
  fotos: {
    icono: 'camara',
    es: 'El dragón parpadeó y salió movido. Pronto habrá otra foto.',
    en: 'The dragon blinked and came out blurry. Another photo is coming.',
  },
  obras: {
    icono: 'cuadro',
    es: 'Pintura fresca: el dragón todavía está dando los últimos trazos.',
    en: 'Wet paint: the dragon is still adding the last strokes.',
  },
  videos: {
    icono: 'play',
    es: 'El dragón sigue editando. Dice que solo falta un corte más.',
    en: 'The dragon is still editing. Just one more cut, it says.',
  },
  hobbies: {
    icono: 'mando',
    es: 'El dragón salió a jugar y se llevó todos los juegos.',
    en: 'The dragon went out to play and took all the games.',
  },
}

// Se muestra cuando una sección no tiene nada publicado.
// Sin "seccion" usa la frase general. "papel" es para fondos washi.
function EstadoVacio({ seccion, papel = false }) {
  const idioma = useIdioma()
  const frase = FRASES[seccion] ?? OTRA

  return (
    <div className="flex w-full max-w-xl items-center gap-5 bg-current/8 p-7 pb-12 [clip-path:polygon(0_0,100%_0,100%_72%,86%_100%,0_100%)]">
      <Icono
        nombre={frase.icono}
        tamano={40}
        className={papel ? 'text-bermellon-osc' : 'text-oro'}
      />
      <p className="min-w-0 text-lg">{frase[idioma]}</p>
    </div>
  )
}

export default EstadoVacio
