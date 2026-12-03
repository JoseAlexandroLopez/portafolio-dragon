import { useEffect, useRef, useState } from 'react'
import { useIdioma } from '../../lib/useIdioma'
import Boton from '../Boton'
import ImagenRayas from '../ImagenRayas'
import CuadroDibujado from './CuadroDibujado'

const TEXTOS = {
  es: {
    pista: 'Raspa aquí',
    mostrar: 'Mostrar todo',
    otro: 'Otro cuadro',
    tapar: 'Volver a tapar',
    falta: '[tu cuadro]',
    aparecio: 'Apareció',
  },
  en: {
    pista: 'Scratch here',
    mostrar: 'Reveal all',
    otro: 'Another painting',
    tapar: 'Cover it again',
    falta: '[your painting]',
    aparecio: 'Revealed',
  },
}

const PINCEL = 52 // px
const META = 0.6 // parte descubierta para que la tinta se vaya sola
const MS_MEDIR = 120
const MUESTRA = 32 // se mide en una copia de 32 × 32: es más rápido

function tapar(lienzo) {
  const { clientWidth: ancho, clientHeight: alto } = lienzo
  const escala = Math.min(window.devicePixelRatio, 2)
  lienzo.width = Math.round(ancho * escala)
  lienzo.height = Math.round(alto * escala)

  const tinta = lienzo.getContext('2d')
  tinta.scale(escala, escala)
  tinta.fillStyle = getComputedStyle(lienzo).color
  tinta.fillRect(0, 0, ancho, alto)
  // Desde aquí, dibujar es borrar.
  tinta.globalCompositeOperation = 'destination-out'
  tinta.lineWidth = PINCEL
  tinta.lineCap = 'round'
  tinta.lineJoin = 'round'
}

function raspar(lienzo, desde, hasta) {
  const tinta = lienzo.getContext('2d')
  tinta.beginPath()
  tinta.moveTo(desde.x, desde.y)
  tinta.lineTo(hasta.x, hasta.y)
  tinta.stroke()
}

// Parte del lienzo que ya no tiene tinta, de 0 a 1.
function parteLimpia(lienzo) {
  const copia = document.createElement('canvas')
  copia.width = MUESTRA
  copia.height = MUESTRA
  const dibujo = copia.getContext('2d', { willReadFrequently: true })
  dibujo.drawImage(lienzo, 0, 0, MUESTRA, MUESTRA)
  const { data } = dibujo.getImageData(0, 0, MUESTRA, MUESTRA)
  let limpios = 0
  for (let i = 3; i < data.length; i += 4) if (data[i] < 128) limpios++
  return limpios / (MUESTRA * MUESTRA)
}

const puntoDe = ({ nativeEvent: { offsetX, offsetY } }) => ({
  x: offsetX,
  y: offsetY,
})

// Raspa y descubre. "cuadros" es una lista de { src, titulo }. Si está vacía,
// debajo de la tinta hay un dibujo.
function Raspa({ cuadros, texto, reto }) {
  const t = TEXTOS[useIdioma()]
  const lienzo = useRef(null)
  const anterior = useRef(null)
  const medido = useRef(0)
  const [turno, setTurno] = useState(0)
  const [visto, setVisto] = useState(false)
  const [empezado, setEmpezado] = useState(false)
  const cuadro = cuadros[turno % cuadros.length]
  const titulo = cuadro?.titulo ?? t.falta

  // La tinta se vuelve a dibujar si cambia el tamaño de la tarjeta.
  useEffect(() => {
    const vigia = new ResizeObserver(() => {
      tapar(lienzo.current)
      setEmpezado(false)
    })
    vigia.observe(lienzo.current)
    return () => vigia.disconnect()
  }, [])

  function medir() {
    if (parteLimpia(lienzo.current) >= META) setVisto(true)
  }

  function empezar(evento) {
    if (evento.button !== 0) return
    evento.currentTarget.setPointerCapture(evento.pointerId)
    anterior.current = puntoDe(evento)
    raspar(lienzo.current, anterior.current, anterior.current)
    setEmpezado(true)
  }

  function seguir(evento) {
    if (!anterior.current) return
    const punto = puntoDe(evento)
    raspar(lienzo.current, anterior.current, punto)
    anterior.current = punto
    if (evento.timeStamp - medido.current < MS_MEDIR) return
    medido.current = evento.timeStamp
    medir()
  }

  function soltar() {
    if (!anterior.current) return
    anterior.current = null
    medir()
  }

  function taparOtraVez() {
    tapar(lienzo.current)
    setTurno(turno + 1)
    setEmpezado(false)
    setVisto(false)
  }

  return (
    <>
      <div className="relative min-h-65 flex-1 overflow-hidden rounded-xl">
        <div className="absolute inset-0">
          {cuadro ? (
            <ImagenRayas
              src={cuadro.src}
              alt={titulo}
              texto={titulo}
              className="size-full"
            />
          ) : (
            <CuadroDibujado />
          )}
        </div>
        <p className="absolute right-3 bottom-3 ml-3 rounded-lg bg-sumi px-3 py-2 font-titulo text-xs leading-snug font-bold text-washi wrap-anywhere">
          {titulo}
        </p>
        {/* pan-y: con el dedo, deslizar hacia arriba o abajo mueve la página. */}
        <canvas
          ref={lienzo}
          aria-hidden="true"
          onPointerDown={empezar}
          onPointerMove={seguir}
          onPointerUp={soltar}
          onPointerCancel={soltar}
          className={`absolute inset-0 size-full cursor-crosshair touch-pan-y text-sumi ${
            visto
              ? 'pointer-events-none opacity-0 transition-opacity duration-500'
              : ''
          }`}
        />
        {!empezado && !visto && (
          <p
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center font-titulo text-sm font-bold tracking-[0.2em] text-oro uppercase"
          >
            {t.pista}
          </p>
        )}
      </div>
      <p aria-live="polite" className="sr-only">
        {visto && `${t.aparecio}: ${titulo}`}
      </p>
      {texto && <p className="wrap-anywhere">{texto}</p>}
      <p>{reto}</p>
      <Boton
        variante="oscuro"
        className="self-start"
        onClick={visto ? taparOtraVez : () => setVisto(true)}
      >
        {!visto ? t.mostrar : cuadros.length > 1 ? t.otro : t.tapar}
      </Boton>
    </>
  )
}

export default Raspa
