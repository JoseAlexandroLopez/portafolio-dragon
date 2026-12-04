import { useEffect, useRef, useState } from 'react'
import { useMovimientoReducido } from './useMovimientoReducido'

const MS_ESPERA = 120 // si el mouse solo pasa de largo, no se descarga nada

// Vista previa de un video, en silencio y en bucle:
//   const { seVe, eventos, propsVideo } = useVistaPrevia(url)
//   <article {...eventos}>{propsVideo && <video {...propsVideo} />}</article>
// El clip se descarga recién la primera vez. Sin clip, con movimiento reducido o
// si el clip falla, propsVideo es null y queda la portada.
export function useVistaPrevia(url) {
  const reducido = useMovimientoReducido()
  const video = useRef(null)
  const [activa, setActiva] = useState(false) // el mouse o el foco están encima
  const [pedida, setPedida] = useState(false) // ya se descargó alguna vez
  const [corre, setCorre] = useState(false)
  const [fallida, setFallida] = useState(null)
  const puede = Boolean(url) && url !== fallida && !reducido
  const encendida = puede && activa

  useEffect(() => {
    if (!encendida) return
    const espera = setTimeout(() => setPedida(true), MS_ESPERA)
    return () => clearTimeout(espera)
  }, [encendida])

  useEffect(() => {
    if (!encendida || !pedida) return
    const clip = video.current
    // Si el navegador no lo permite, queda la portada.
    clip.play().catch(() => {})
    return () => {
      clip.pause()
      clip.currentTime = 0
    }
  }, [encendida, pedida])

  return {
    seVe: encendida && corre,
    eventos: puede
      ? {
          onPointerEnter: ({ pointerType }) => {
            if (pointerType === 'mouse') setActiva(true)
          },
          onPointerLeave: () => setActiva(false),
          onFocus: ({ target }) => {
            if (target.matches(':focus-visible')) setActiva(true)
          },
          onBlur: () => setActiva(false),
          // Al abrir el video, la vista previa se detiene.
          onClick: () => setActiva(false),
        }
      : undefined,
    propsVideo:
      puede && pedida
        ? {
            ref: video,
            src: url,
            muted: true,
            loop: true,
            playsInline: true,
            preload: 'auto',
            disablePictureInPicture: true,
            'aria-hidden': true,
            onPlaying: () => setCorre(true),
            onPause: () => setCorre(false),
            onError: () => setFallida(url),
          }
        : null,
  }
}
