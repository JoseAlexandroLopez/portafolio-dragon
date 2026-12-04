import { useState } from 'react'
import { urlArchivo } from '../../lib/urlArchivo'
import { useFotos } from '../../lib/useDatos'
import { useT, useTextos } from '../../lib/useIdioma'
import Silueta from './Silueta'

// Primera foto publicada con lugar "inicio". Si no hay o no carga, la silueta.
function RetratoFoto() {
  const { data, isLoading } = useFotos('inicio')
  const [fallida, setFallida] = useState(null)
  const t = useTextos().inicio.retrato
  const foto = data?.[0]
  const pie = useT(foto)('pie')
  const src = foto && urlArchivo('fotos', foto.imagen_path)

  if (isLoading) return null
  if (!src || src === fallida) return <Silueta />
  return (
    <img
      src={src}
      alt={pie || t.alt}
      width="330"
      height="440"
      loading="lazy"
      decoding="async"
      draggable={false}
      onError={() => setFallida(src)}
      className="size-full object-contain object-bottom motion-safe:animate-aparecer"
    />
  )
}

export default RetratoFoto
