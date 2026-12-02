import Boton from '../components/Boton'
import Pagina from '../components/Pagina'
import { IDIOMA, SECCIONES } from '../data/secciones'

const TEXTOS = {
  es: {
    etiqueta: 'Sin señal',
    titulo: 'Te perdiste en la montaña',
    parrafo: 'Aquí no hay página, solo un dragón durmiendo. Mejor no lo despiertes.',
    boton: 'Volver al inicio',
  },
  en: {
    etiqueta: 'No signal',
    titulo: 'You got lost in the mountains',
    parrafo: 'There is no page here, just a sleeping dragon. Better not wake it.',
    boton: 'Back to home',
  },
}

function NoEncontrada() {
  const t = TEXTOS[IDIOMA]

  return (
    <Pagina icono="montana" numero="404" etiqueta={t.etiqueta} titulo={t.titulo}>
      <p className="max-w-prose text-xl leading-[1.6]">{t.parrafo}</p>
      <Boton to={SECCIONES.inicio.ruta}>{t.boton}</Boton>
    </Pagina>
  )
}

export default NoEncontrada
