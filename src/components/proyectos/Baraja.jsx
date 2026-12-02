import {
  animate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { rutaProyecto } from '../../data/secciones'
import { enIdioma } from '../../lib/enIdioma'
import { useIdioma } from '../../lib/useIdioma'
import Icono from '../Icono'
import TarjetaExpediente from '../TarjetaExpediente'

const TEXTOS = {
  es: {
    baraja: 'Baraja de expedientes',
    abrir: 'Abrir expediente',
    expediente: 'Expediente',
    de: 'de',
    anterior: 'Expediente anterior',
    siguiente: 'Expediente siguiente',
  },
  en: {
    baraja: 'Deck of case files',
    abrir: 'Open case file',
    expediente: 'Case file',
    de: 'of',
    anterior: 'Previous case file',
    siguiente: 'Next case file',
  },
}

// Fórmulas de la baraja. "off" es la distancia de cada carta a la del frente.
const PASO = 205
const giroDe = (off) =>
  `translateX(${off * PASO}px) rotateY(${off * -24}deg) translateZ(${Math.abs(off) * -110}px)`

// Más allá de dos puestos la carta se esconde (se desvanece en medio puesto).
function opacidadDe(off) {
  const lejos = Math.abs(off)
  if (lejos <= 2) return 1 - lejos * 0.12
  return Math.max(0, 0.76 * (1 - (lejos - 2) * 2))
}

const RESORTE = { type: 'spring', stiffness: 260, damping: 30 }
const UMBRAL = 60 // píxeles que hay que arrastrar para cambiar de carta

// "posicion" es un número que se mueve entre cartas: 1.5 está a mitad de camino
// entre la segunda y la tercera. De ahí sale el lugar de cada carta.
function Carta({ indice, posicion, children }) {
  const transform = useTransform(posicion, (p) => giroDe(indice - p))
  const opacity = useTransform(posicion, (p) => opacidadDe(indice - p))
  const zIndex = useTransform(posicion, (p) => -Math.round(Math.abs(indice - p) * 10))
  const visibility = useTransform(opacity, (o) => (o > 0 ? 'visible' : 'hidden'))

  return (
    <m.li
      style={{ transform, opacity, zIndex, visibility }}
      className="absolute top-7.5 left-1/2 -ml-32.5"
    >
      {children}
    </m.li>
  )
}

function Flecha({ icono, className, ...props }) {
  return (
    <button
      type="button"
      className={`flex size-13 cursor-pointer items-center justify-center rounded-full border transition-colors aria-disabled:cursor-not-allowed aria-disabled:opacity-40 md:absolute md:top-47.5 ${className}`}
      {...props}
    >
      <Icono nombre={icono} tamano={22} />
    </button>
  )
}

// Al abrir un expediente, su portada viaja hasta el detalle: las une el layoutId.
// layoutDependency fijo: no se anima sola al girar la baraja.
function PortadaViajera({ slug, children }) {
  return (
    <m.div
      layoutId={`portada-${slug}`}
      layoutDependency={slug}
      transition={RESORTE}
      className="size-full"
    >
      {children}
    </m.div>
  )
}

// Se gira arrastrando, con los botones, con las flechas del teclado o tocando
// una carta de los lados. Tocar la del frente abre su expediente.
function Baraja({ proyectos, elegido, alElegir }) {
  const idioma = useIdioma()
  const t = TEXTOS[idioma]
  const total = proyectos.length
  const reducido = useReducedMotion()
  const posicion = useMotionValue(elegido)
  const mazo = useRef(null)
  const enlaces = useRef([])
  const inicio = useRef(elegido)
  const arrastrada = useRef(false)
  const titulo = enIdioma(proyectos[elegido], 'titulo', idioma)

  useEffect(() => {
    if (posicion.get() === elegido) return
    if (reducido) {
      // Sin movimiento: cambia de golpe y aparece en 150 ms.
      posicion.jump(elegido)
      const fundido = animate(mazo.current, { opacity: [0.3, 1] }, { duration: 0.15 })
      return () => fundido.complete()
    }
    const giro = animate(posicion, elegido, RESORTE)
    return () => giro.stop()
  }, [elegido, posicion, reducido])

  function irA(destino) {
    const i = Math.min(total - 1, Math.max(0, destino))
    if (i !== elegido) alElegir(i)
    // Se soltó sin llegar al umbral: la carta vuelve a su sitio.
    else if (posicion.get() !== i) animate(posicion, i, RESORTE)
    return i
  }

  function alPresionarTecla(evento) {
    const pasos = { ArrowRight: 1, ArrowLeft: -1 }[evento.key]
    if (!pasos) return
    evento.preventDefault()
    const i = irA(elegido + pasos)
    // Si el foco estaba en una carta, pasa a la nueva del frente.
    if (mazo.current.contains(evento.target)) {
      enlaces.current[i].focus({ preventScroll: true })
    }
  }

  function alEmpezarArrastre() {
    posicion.stop()
    inicio.current = elegido
    arrastrada.current = true
  }

  function alArrastrar(_, { offset }) {
    if (reducido) return
    const donde = inicio.current - offset.x / PASO
    posicion.set(Math.min(total - 0.7, Math.max(-0.3, donde)))
  }

  function alSoltar(_, { offset }) {
    const cartas = Math.max(1, Math.round(Math.abs(offset.x) / PASO))
    const pasos = Math.abs(offset.x) < UMBRAL ? 0 : -Math.sign(offset.x) * cartas
    irA(inicio.current + pasos)
  }

  // Al soltar después de arrastrar llega un clic que no hay que tomar en cuenta.
  function alHacerClic(evento) {
    if (!arrastrada.current) return
    evento.preventDefault()
    evento.stopPropagation()
    arrastrada.current = false
  }

  // Con mouse o dedo, una carta de los lados pasa al frente. Con un lector de
  // pantalla (detail es 0) o pidiendo otra pestaña, se abre directamente.
  function alTocarCarta(evento, i) {
    const otraPestana = evento.metaKey || evento.ctrlKey || evento.shiftKey
    if (i === elegido || otraPestana || evento.detail === 0) return
    evento.preventDefault()
    irA(i)
  }

  return (
    <div
      role="group"
      aria-label={t.baraja}
      onKeyDown={alPresionarTecla}
      className="relative w-full"
    >
      <m.div
        onPointerDownCapture={() => {
          arrastrada.current = false
        }}
        onClickCapture={alHacerClic}
        onPanStart={alEmpezarArrastre}
        onPan={alArrastrar}
        onPanEnd={alSoltar}
        // Usa también los márgenes de la página, para no cortar las cartas de los lados.
        className="-mx-6 cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing sm:-mx-16 lg:-ml-32 lg:pl-16"
      >
        <ul ref={mazo} className="relative isolate h-107.5 perspective-[1400px]">
          {proyectos.map((proyecto, i) => {
            const frente = i === elegido
            const nombre = enIdioma(proyecto, 'titulo', idioma)
            return (
              <Carta key={proyecto.id} indice={i} posicion={posicion}>
                <TarjetaExpediente
                  proyecto={proyecto}
                  idioma={idioma}
                  activa={frente}
                  titulo="p"
                  envolver={(portada) => (
                    <PortadaViajera slug={proyecto.slug}>{portada}</PortadaViajera>
                  )}
                />
                <Link
                  ref={(enlace) => {
                    enlaces.current[i] = enlace
                  }}
                  to={rutaProyecto(proyecto.slug)}
                  aria-label={`${t.abrir}: ${nombre}`}
                  tabIndex={frente ? 0 : -1}
                  draggable={false}
                  onClick={(evento) => alTocarCarta(evento, i)}
                  className="absolute inset-0 rounded-2xl"
                />
              </Carta>
            )
          })}
        </ul>
      </m.div>

      {total > 1 && (
        <div className="mt-2 flex items-center justify-between gap-4 md:justify-center">
          <Flecha
            icono="anterior"
            aria-label={t.anterior}
            aria-disabled={elegido === 0}
            onClick={() => irA(elegido - 1)}
            className="border-sumi bg-washi hover:border-bermellon-osc md:left-0"
          />
          <p
            aria-live="polite"
            className="text-center font-titulo text-sm font-bold tracking-[0.16em] uppercase"
          >
            {t.expediente} {elegido + 1} {t.de} {total}
            <span className="sr-only">: {titulo}</span>
          </p>
          <Flecha
            icono="siguiente"
            aria-label={t.siguiente}
            aria-disabled={elegido === total - 1}
            onClick={() => irA(elegido + 1)}
            className="border-transparent bg-bermellon text-sumi hover:bg-oro md:right-0"
          />
        </div>
      )}
    </div>
  )
}

export default Baraja
