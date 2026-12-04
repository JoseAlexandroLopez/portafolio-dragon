import { useState } from 'react'
import { idTikTok } from '../../lib/tiktok'
import { useVideos } from '../../lib/useDatos'
import { useIdioma, useTextos } from '../../lib/useIdioma'
import Deslizador from '../Deslizador'
import EstadoError from '../estados/EstadoError'
import EstadoVacio from '../estados/EstadoVacio'
import Esqueleto from '../estados/Esqueleto'
import TarjetaVideo from '../TarjetaVideo'
import VisorVideo from './VisorVideo'

// Cubre toda la tarjeta: se puede tocar en cualquier parte.
const CUBRE =
  'cursor-pointer text-left outline-none! after:absolute after:inset-0'

// Abre el visor. Si el enlace no trae el número del video, lleva a TikTok.
function Accion({ video, alAbrir, children }) {
  const t = useTextos().flox.videos

  if (idTikTok(video.url)) {
    return (
      <button type="button" onClick={alAbrir} className={CUBRE}>
        <span className="sr-only">{t.reproducir}</span>
        {children}
      </button>
    )
  }
  return (
    <a href={video.url} target="_blank" rel="noreferrer" className={CUBRE}>
      {children}
      <span className="sr-only">{t.nueva}</span>
    </a>
  )
}

function Galeria({ videos }) {
  const idioma = useIdioma()
  const t = useTextos().flox.videos
  const [abierto, setAbierto] = useState(null)

  return (
    <>
      <Deslizador
        intro={t.intro}
        anterior={t.anterior}
        siguiente={t.siguiente}
      >
        {videos.map((video) => (
          <li
            key={video.id}
            className="group w-60 max-w-full shrink-0 snap-start rounded-2xl outline-offset-2 outline-oro has-[:focus-visible]:outline-2"
          >
            <TarjetaVideo
              video={video}
              idioma={idioma}
              envolver={(titulo) => (
                <Accion video={video} alAbrir={() => setAbierto(video)}>
                  {titulo}
                </Accion>
              )}
            />
          </li>
        ))}
      </Deslizador>
      {abierto && (
        <VisorVideo
          video={abierto}
          id={idTikTok(abierto.url)}
          alCerrar={() => setAbierto(null)}
        />
      )}
    </>
  )
}

// Videos publicados en el panel.
function Videos() {
  const { data, isPending, isLoadingError, refetch } = useVideos()

  if (isPending) return <Esqueleto seccion="videos" />
  if (isLoadingError) return <EstadoError alReintentar={refetch} />
  if (data.length === 0) return <EstadoVacio seccion="videos" />
  return <Galeria videos={data} />
}

export default Videos
