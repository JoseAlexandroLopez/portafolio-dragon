import { useState } from 'react'
import { urlArchivo } from '../../lib/urlArchivo'
import { useFotos } from '../../lib/useDatos'
import { useIdioma, useT } from '../../lib/useIdioma'
import Silueta from './Silueta'

const ALT = {
  es: 'Retrato de Alexandro López',
  en: 'Portrait of Alexandro López',
}

// Primera foto publicada con lugar "inicio". Si no hay o no carga, la silueta.
function RetratoFoto() {
  const { data, isLoading } = useFotos('inicio')
  const [fallida, setFallida] = useState(null)
  const idioma = useIdioma()
  const foto = data?.[0]
  const pie = useT(foto)('pie')
  const src = foto && urlArchivo('fotos', foto.imagen_path)

  if (isLoading) return null
  if (!src || src === fallida) return <Silueta />
  return (
    <img
      src={src}
      alt={pie || ALT[idioma]}
      draggable={false}
      onError={() => setFallida(src)}
      className="size-full object-contain object-bottom motion-safe:animate-aparecer"
    />
  )
}

export default RetratoFoto
