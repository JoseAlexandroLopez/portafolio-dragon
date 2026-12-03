import { useState } from 'react'
import { FUERA_DEL_CODIGO } from '../../data/hobbies'
import { detalleObra } from '../../lib/detalleObra'
import { enIdioma } from '../../lib/enIdioma'
import { urlArchivo } from '../../lib/urlArchivo'
import { useObras } from '../../lib/useDatos'
import { useIdioma } from '../../lib/useIdioma'
import EstadoError from '../estados/EstadoError'
import EstadoVacio from '../estados/EstadoVacio'
import Esqueleto from '../estados/Esqueleto'
import TarjetaObra from '../TarjetaObra'
import Ventana from '../Ventana'

const TEXTOS = {
  es: { ver: 'Ver obra: ', cerrar: 'Cerrar obra' },
  en: { ver: 'View artwork: ', cerrar: 'Close artwork' },
}

// La obra entera, sin recortar.
function VisorObra({ obra, alCerrar }) {
  const idioma = useIdioma()
  const titulo = enIdioma(obra, 'titulo', idioma)

  return (
    <Ventana
      titulo={titulo}
      cerrar={TEXTOS[idioma].cerrar}
      alCerrar={alCerrar}
      className="w-[min(56rem,100vw-1rem)]"
    >
      <img
        src={urlArchivo('obras', obra.imagen_path)}
        alt={titulo}
        className="mx-auto max-h-[calc(100dvh-9.5rem)] min-h-40 max-w-full rounded-xl object-contain"
      />
      <p className="text-sm text-niebla">{detalleObra(obra, idioma)}</p>
    </Ventana>
  )
}

// Obras publicadas en el panel. Al tocar una se ve entera.
function Galeria() {
  const idioma = useIdioma()
  const t = TEXTOS[idioma]
  const { data, isPending, isLoadingError, refetch } = useObras()
  const [abierta, setAbierta] = useState(null)

  if (isPending) return <Esqueleto seccion="obras" />
  if (isLoadingError) return <EstadoError alReintentar={refetch} />
  if (data.length === 0) return <EstadoVacio seccion="obras" />
  return (
    <>
      <p className="text-lg">{FUERA_DEL_CODIGO[idioma].galeria.intro}</p>
      <ul className="grid w-full max-w-7xl grid-cols-2 gap-4 sm:gap-5 xl:grid-cols-4">
        {data.map((obra) => (
          <li
            key={obra.id}
            className="relative rounded-[14px] outline-offset-2 outline-oro transition-transform has-[:focus-visible]:outline-2 motion-safe:hover:-translate-y-1"
          >
            <TarjetaObra
              obra={obra}
              idioma={idioma}
              envolver={(titulo) => (
                <button
                  type="button"
                  onClick={() => setAbierta(obra)}
                  className="cursor-pointer text-left outline-none! after:absolute after:inset-0"
                >
                  <span className="sr-only">{t.ver}</span>
                  {titulo}
                </button>
              )}
            />
          </li>
        ))}
      </ul>
      {abierta && (
        <VisorObra obra={abierta} alCerrar={() => setAbierta(null)} />
      )}
    </>
  )
}

export default Galeria
