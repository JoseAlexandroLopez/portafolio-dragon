import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState } from 'react'
import { TIPOS_TRAYECTORIA } from '../../data/opciones'
import { SECRETOS } from '../../data/secretos'
import { alDeslizarse, desplazarA } from '../../lib/desplazar'
import { enIdioma } from '../../lib/enIdioma'
import { periodoLegible } from '../../lib/fechas'
import { ALTO, parteHasta, PASO } from '../../lib/sendero'
import { useIdioma, useTextos } from '../../lib/useIdioma'
import { descubrirSecreto } from '../../lib/useSecretos'
import Icono from '../Icono'
import TarjetaEtapa from '../TarjetaEtapa'
import Dragon from './Dragon'
import Paisaje from './Paisaje'
import Parada from './Parada'
import Sendero from './Sendero'

gsap.registerPlugin(useGSAP, ScrollTrigger)
// Si el equipo se traba, el dragón no se queda atrás del scroll.
gsap.ticker.lagSmoothing(0)

// Lugar del dragón en la pantalla, de 0 a 1: empieza a la izquierda, para ver lo
// que viene, y termina a la derecha.
const SALIDA = 0.3
const LLEGADA = 0.7
const CERCA = 6 // px antes de una parada en los que ya cuenta como llegada
// En pantallas grandes el paisaje crece, pero siempre se ve este ancho.
const ESCALA_MAXIMA = 1.9
const ANCHO_MINIMO = 900
const SUELO = 0.4 // parte del alto que sobra que se llena con suelo; el resto, cielo
const BAJADA = 1.4 // px que hay que bajar por cada px de sendero

// Margen del texto, igual que en <Bloque>: el escenario va de borde a borde.
const MARGEN_TEXTO = 'px-6 sm:px-16 lg:pl-48'

function Flecha({ icono, apagada, ...props }) {
  return (
    <button
      type="button"
      aria-disabled={apagada}
      className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-piedra hundible hover:border-bermellon apagable aria-disabled:cursor-default"
      {...props}
    >
      <Icono nombre={icono} tamano={20} />
    </button>
  )
}

// Deja fijo el escenario y, al bajar, mueve el paisaje de lado y lleva al dragón
// por el sendero. Devuelve las referencias, la última parada a la que llegó y
// cómo ir a otra.
function useRecorrido(total) {
  const escenario = useRef(null)
  const lienzo = useRef(null) // lo que se agranda en pantallas grandes
  const camino = useRef(null)
  const dragon = useRef(null)
  const barra = useRef(null)
  const viaje = useRef(null)
  // Parada a la que se está yendo: así varios toques seguidos se suman.
  const destino = useRef(null)
  const [parada, setParada] = useState(0)

  useGSAP(
    () => {
      const trazo = camino.current
      const largo = trazo.getTotalLength()
      const pistas = lienzo.current.querySelectorAll('[data-pista]')
      const montanas = lienzo.current.querySelectorAll('[data-velocidad]')
      const estado = { avance: 0 }
      let ancho = 0
      let escala = 1

      function medir() {
        const { clientWidth, clientHeight } = lienzo.current.parentElement
        const cabe = Math.min(clientHeight / ALTO, clientWidth / ANCHO_MINIMO)
        escala = gsap.utils.clamp(1, ESCALA_MAXIMA, cabe)
        ancho = clientWidth / escala
        const sobra = Math.max(0, clientHeight - ALTO * escala)
        lienzo.current.style.transform = `translateY(${-sobra * SUELO}px) scale(${escala})`
      }

      function pintar() {
        const { avance } = estado
        const { x, y } = trazo.getPointAtLength(avance * largo)
        const lugar = ancho * (SALIDA + (LLEGADA - SALIDA) * avance)

        for (const pista of pistas) {
          pista.style.transform = `translateX(${lugar - x}px)`
        }
        for (const fila of montanas) {
          fila.style.transform = `translateX(${-x * fila.dataset.velocidad}px)`
        }
        dragon.current.style.transform = `translate(${x}px, ${y}px)`
        barra.current.style.transform = `scaleX(${avance})`
        setParada(Math.floor((x + CERCA) / PASO))
      }

      const tween = gsap.to(estado, {
        avance: 1,
        ease: 'none',
        onUpdate: pintar,
        scrollTrigger: {
          trigger: escenario.current,
          pin: true,
          scrub: 1,
          // Debajo del encabezado: lo mide su scroll-margin.
          start: () => {
            medir()
            return `top ${getComputedStyle(escenario.current).scrollMarginTop}`
          },
          end: `+=${largo * BAJADA}`,
          onRefresh: pintar,
          onScrubComplete: () => {
            destino.current = null
          },
        },
      })
      pintar()
      viaje.current = {
        gatillo: tween.scrollTrigger,
        partes: Array.from({ length: total }, (_, i) =>
          parteHasta(trazo, i * PASO),
        ),
      }

      // Al llegar las fuentes, lo de arriba cambia de alto.
      let vivo = true
      document.fonts.ready.then(() => vivo && ScrollTrigger.refresh())
      return () => {
        vivo = false
      }
    },
    { dependencies: [total], revertOnUpdate: true },
  )

  function irA(nueva) {
    const { gatillo, partes } = viaje.current
    destino.current = Math.max(0, Math.min(total - 1, nueva))
    desplazarA(
      gatillo.start + (gatillo.end - gatillo.start) * partes[destino.current],
      { suave: true },
    )
  }

  return {
    refs: { escenario, lienzo, camino, dragon, barra },
    parada: Math.min(parada, total - 1),
    irA,
    mover: (pasos) => irA((destino.current ?? parada) + pasos),
    olvidarDestino: () => {
      destino.current = null
    },
  }
}

// Camino de montañas que se recorre al bajar por la página.
// Si no cabe o hay movimiento reducido va ListaEtapas: ver useHayRecorrido.
function Camino({ etapas }) {
  const idioma = useIdioma()
  const t = useTextos().trayectoria
  const { meta } = t
  const total = etapas.length + 1 // la última es la meta
  const ultima = total - 1
  const { refs, parada, irA, mover, olvidarDestino } = useRecorrido(total)
  const alFinal = parada === ultima

  // El camino se mueve al mismo paso que el scroll suave.
  useEffect(() => alDeslizarse(ScrollTrigger.update), [])

  // Al cambiar de idioma, los textos de arriba cambian de alto.
  useEffect(() => {
    ScrollTrigger.refresh()
  }, [idioma])

  useEffect(() => {
    if (alFinal) descubrirSecreto(SECRETOS.camino)
  }, [alFinal])

  function alPresionarTecla(evento) {
    if (evento.key === 'ArrowRight') mover(1)
    else if (evento.key === 'ArrowLeft') mover(-1)
    else return
    evento.preventDefault()
  }

  return (
    // ScrollTrigger envuelve el escenario: este div es el padre que React conoce.
    <div className="-mx-6 self-stretch sm:-mx-16 lg:-ml-48">
      <div
        ref={refs.escenario}
        role="group"
        aria-label={t.camino}
        onKeyDown={alPresionarTecla}
        onWheel={olvidarDestino}
        onTouchStart={olvidarDestino}
        className="flex h-[calc(100svh-8.75rem)] scroll-mt-19 lg:h-[calc(100svh-4.75rem)] flex-col border-y border-linea bg-sumi"
      >
        <div className="relative isolate min-h-84 flex-1 overflow-hidden">
          <div
            ref={refs.lienzo}
            style={{ height: ALTO, top: `max(0px, calc(100% - ${ALTO}px))` }}
            className="absolute inset-x-0 origin-bottom-left"
          >
            <Paisaje total={total} />
            <div
              data-pista
              className="absolute inset-y-0 left-0 will-change-transform"
            >
              <Sendero total={total} camino={refs.camino} />
              <ol className="absolute inset-y-0 left-0">
                {etapas.map((etapa, i) => {
                  const { id, inicio, fin, tipo, organizacion } = etapa
                  return (
                    <Parada
                      key={id}
                      indice={i}
                      activa={i === parada}
                      encendida={i <= parada}
                      rotulo={
                        periodoLegible(inicio, fin, idioma) ||
                        TIPOS_TRAYECTORIA[tipo]?.[idioma]
                      }
                      titulo={enIdioma(etapa, 'titulo', idioma)}
                      detalle={organizacion}
                      alTocar={() => irA(i)}
                    />
                  )
                })}
                <Parada
                  meta
                  indice={ultima}
                  activa={alFinal}
                  encendida={alFinal}
                  rotulo={meta.rotulo}
                  titulo={meta.titulo}
                  alTocar={() => irA(ultima)}
                />
              </ol>
              <Dragon ref={refs.dragon} idioma={idioma} />
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="h-1 shrink-0 bg-sumi-3">
          <div
            ref={refs.barra}
            style={{ transform: 'scaleX(0)' }}
            className="size-full origin-left bg-bermellon"
          />
        </div>

        {/* Si una descripción es muy larga, se desplaza aquí dentro. */}
        <div
          className={`flex min-h-0 items-center gap-8 overflow-y-auto py-4 ${MARGEN_TEXTO}`}
        >
          {/* Todos los detalles comparten el sitio: el alto no salta al cambiar. */}
          <div className="grid min-w-0 flex-1 self-start">
            {etapas.map((etapa, i) => (
              <div
                key={etapa.id}
                className={`col-start-1 row-start-1 ${i === parada ? '' : 'invisible'}`}
              >
                <TarjetaEtapa
                  etapa={etapa}
                  idioma={idioma}
                  nivel="h2"
                  apaisada
                />
              </div>
            ))}
            <div
              className={`col-start-1 row-start-1 ${alFinal ? '' : 'invisible'}`}
            >
              <p className="font-titulo text-xs font-bold tracking-[0.14em] text-oro uppercase">
                {meta.rotulo}
              </p>
              <h2 className="mt-1.5 text-xl leading-tight font-bold">
                {meta.titulo}
              </h2>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-2.5 font-titulo text-[0.8125rem] font-bold tracking-[0.16em] text-niebla uppercase">
            <div className="flex gap-2.5">
              <Flecha
                icono="anterior"
                aria-label={t.anterior}
                apagada={parada === 0}
                onClick={() => mover(-1)}
              />
              <Flecha
                icono="siguiente"
                aria-label={t.siguiente}
                apagada={alFinal}
                onClick={() => mover(1)}
              />
            </div>
            <p aria-live="polite">
              {t.etapa(parada + 1, total)}
              <span className="sr-only">
                : {alFinal ? meta.titulo : enIdioma(etapas[parada], 'titulo', idioma)}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Camino
