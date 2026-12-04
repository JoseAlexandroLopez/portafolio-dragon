import { useState } from 'react'
import { detalleObra } from '../../lib/detalleObra'
import { enIdioma } from '../../lib/enIdioma'
import { urlArchivo } from '../../lib/urlArchivo'
import { useObras } from '../../lib/useDatos'
import { useIdioma, useTextos } from '../../lib/useIdioma'
import Aparece from '../Aparece'
import EstadoError from '../estados/EstadoError'
import EstadoVacio from '../estados/EstadoVacio'
import Esqueleto from '../estados/Esqueleto'
import TarjetaObra from '../TarjetaObra'
import Ventana from '../Ventana'

// La obra entera, sin recortar. "ancho" y "alto" son los de la imagen.
function VisorObra({ obra, ancho, alto, alCerrar }) {
  const idioma = useIdioma()
  const titulo = enIdioma(obra, 'titulo', idioma)

  return (
    <Ventana
      titulo={titulo}
      cerrar={useTextos().hobbies.galeria.cerrar}
      alCerrar={alCerrar}
      className="w-[min(56rem,100vw-1rem)]"
    >
      <img
        src={urlArchivo('obras', obra.imagen_path)}
        alt={titulo}
        width={ancho}
        height={alto}
        loading="lazy"
        decoding="async"
        className="mx-auto h-auto w-auto max-h-[calc(100dvh-9.5rem)] min-h-40 max-w-full rounded-xl object-contain"
      />
      <p className="text-sm text-niebla">{detalleObra(obra, idioma)}</p>
    </Ventana>
  )
}

// Obras publicadas en el panel. Al tocar una se ve entera.
function Galeria() {
  const idioma = useIdioma()
  const t = useTextos().hobbies.galeria
  const { data, isPending, isLoadingError, refetch } = useObras()
  const [abierta, setAbierta] = useState(null)

  // El tamaño sale de la tarjeta, que ya descargó la misma imagen.
  function abrir(obra, tarjeta) {
    const imagen = tarjeta.querySelector('img')
    setAbierta({
      obra,
      ancho: imagen?.naturalWidth || undefined,
      alto: imagen?.naturalHeight || undefined,
    })
  }

  if (isPending) return <Esqueleto seccion="obras" />
  if (isLoadingError) return <EstadoError alReintentar={refetch} />
  if (data.length === 0) return <EstadoVacio seccion="obras" />
  return (
    <>
      <p className="text-lg">{t.intro}</p>
      <ul className="grid w-full max-w-7xl grid-cols-2 gap-4 sm:gap-5 xl:grid-cols-4">
        {data.map((obra, i) => (
          // transition-[translate]: solo el hover, para no frenar a Aparece.
          <Aparece
            como="li"
            key={obra.id}
            espera={(i % 4) * 0.06}
            className="group relative rounded-[14px] outline-offset-2 outline-oro transition-[translate] has-[:focus-visible]:outline-2 motion-safe:hover:-translate-y-1"
          >
            <TarjetaObra
              obra={obra}
              idioma={idioma}
              envolver={(titulo) => (
                <button
                  type="button"
                  onClick={({ currentTarget }) =>
                    abrir(obra, currentTarget.closest('li'))
                  }
                  className="cursor-pointer text-left outline-none! after:absolute after:inset-0"
                >
                  <span className="sr-only">{t.ver}</span>
                  {titulo}
                </button>
              )}
            />
          </Aparece>
        ))}
      </ul>
      {abierta && (
        <VisorObra {...abierta} alCerrar={() => setAbierta(null)} />
      )}
    </>
  )
}

export default Galeria
