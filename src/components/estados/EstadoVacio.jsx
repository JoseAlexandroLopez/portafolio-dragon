import { useTextos } from '../../lib/useIdioma'
import Icono from '../Icono'

const ICONOS = {
  proyectos: 'carpeta',
  habilidades: 'sol',
  trayectoria: 'montana',
  certificados: 'medalla',
  fotos: 'camara',
  obras: 'cuadro',
  videos: 'play',
  hobbies: 'mando',
}

// Se muestra cuando una sección no tiene nada publicado.
// Sin "seccion" usa la frase general. "papel" es para fondos washi.
function EstadoVacio({ seccion, papel = false }) {
  const frases = useTextos().estados.vacio

  return (
    <div className="flex w-full max-w-xl items-center gap-5 bg-current/8 p-7 pb-12 [clip-path:polygon(0_0,100%_0,100%_72%,86%_100%,0_100%)]">
      <Icono
        nombre={ICONOS[seccion] ?? 'ojo'}
        tamano={40}
        className={papel ? 'text-bermellon-osc' : 'text-oro'}
      />
      <p className="min-w-0 text-lg">{frases[seccion] ?? frases.otra}</p>
    </div>
  )
}

export default EstadoVacio
