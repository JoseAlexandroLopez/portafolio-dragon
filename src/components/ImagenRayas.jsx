import { useState } from 'react'

// Imagen que muestra rayas mientras no exista o si no carga. "ancho" y "alto" son
// el tamaño más grande con el que se ve: guardan su sitio hasta que llega.
function ImagenRayas({ src, alt, texto, ancho, alto, className = '' }) {
  const [fallida, setFallida] = useState(null)
  const hayImagen = src && src !== fallida

  return (
    <div
      className={`rayas flex shrink-0 items-center justify-center overflow-hidden font-texto text-xs text-niebla ${className}`}
    >
      {hayImagen ? (
        <img
          src={src}
          alt={alt}
          width={ancho}
          height={alto}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="size-full object-cover"
          onError={() => setFallida(src)}
        />
      ) : (
        texto
      )}
    </div>
  )
}

export default ImagenRayas
