import { useEffect, useRef, useState } from 'react'
import { enIdioma } from '../../lib/enIdioma'
import { urlReproductor } from '../../lib/tiktok'
import { useIdioma, useTextos } from '../../lib/useIdioma'
import EnlaceExterno from '../EnlaceExterno'
import Ventana from '../Ventana'

const MS_TAB = 300 // lo que puede tardar el foco en moverse tras presionar Tab

// Si se hace clic en el reproductor, el teclado se queda dentro de TikTok y Esc ya
// no llega a la ventana. Aquí se recupera, solo en equipos con mouse. Quien entra
// con Tab se queda dentro, para poder usar los controles.
function useEscTrasClic(marco) {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    let ultimoTab = -Infinity

    function anotarTab({ key, timeStamp }) {
      if (key === 'Tab') ultimoTab = timeStamp
    }
    function recuperar({ timeStamp }) {
      const conTab = timeStamp - ultimoTab < MS_TAB
      const dentro = document.activeElement === marco.current
      if (dentro && !conTab) {
        setTimeout(() => marco.current?.closest('dialog').focus())
      }
    }

    window.addEventListener('keydown', anotarTab)
    window.addEventListener('blur', recuperar)
    return () => {
      window.removeEventListener('keydown', anotarTab)
      window.removeEventListener('blur', recuperar)
    }
  }, [marco])
}

// Ventana con el reproductor oficial de TikTok, que se carga recién al abrirla.
function VisorVideo({ video, id, alCerrar }) {
  const idioma = useIdioma()
  const t = useTextos().flox.videos
  const marco = useRef(null)
  const [listo, setListo] = useState(false)
  const titulo = enIdioma(video, 'titulo', idioma)
  useEscTrasClic(marco)

  return (
    <Ventana
      titulo={titulo}
      cerrar={t.cerrar}
      alCerrar={alCerrar}
      className="w-[calc(var(--ancho)+2rem)] [--ancho:max(12rem,min(24rem,100vw-3.5rem,(100dvh-11rem)*9/16))]"
    >
      <div className="rayas relative aspect-9/16 w-full overflow-hidden rounded-xl">
        {!listo && (
          <p className="absolute inset-0 flex items-center justify-center p-6 text-center text-sm">
            {t.cargando}
          </p>
        )}
        <iframe
          ref={marco}
          src={urlReproductor(id)}
          title={t.reproductor(titulo)}
          onLoad={() => setListo(true)}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          className="absolute inset-0 size-full"
        />
      </div>
      <EnlaceExterno href={video.url} variante="secundario">
        {t.enTikTok}
      </EnlaceExterno>
    </Ventana>
  )
}

export default VisorVideo
