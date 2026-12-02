import { useState } from 'react'

// Imagen que muestra rayas mientras no exista o si no carga.
function ImagenRayas({ src, alt, texto, className = '' }) {
  const [fallida, setFallida] = useState(null)
  const hayImagen = src && src !== fallida

  return (
    <div
      className={`rayas flex shrink-0 items-center justify-center overflow-hidden text-xs text-niebla ${className}`}
    >
      {hayImagen ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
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
