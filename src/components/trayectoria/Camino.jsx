import { useEffect, useRef, useState } from 'react'
import { TIPOS_TRAYECTORIA } from '../../data/opciones'
import { META } from '../../data/trayectoria'
import { enIdioma } from '../../lib/enIdioma'
import { periodoLegible } from '../../lib/fechas'
import { alturaDe, alturaEn, ALTO, PASO } from '../../lib/sendero'
import { useIdioma } from '../../lib/useIdioma'
import { descubrirSecreto, SECRETOS } from '../../lib/useSecretos'
import AvisoSecreto from '../AvisoSecreto'
import Icono from '../Icono'
import TarjetaEtapa from '../TarjetaEtapa'
import Paisaje from './Paisaje'
import Parada from './Parada'

const TEXTOS = {
  es: {
    camino: 'Camino de etapas',
    aqui: 'Estás aquí',
    arrastra: 'Arrastra para recorrer',
    anterior: 'Etapa anterior',
    siguiente: 'Etapa siguiente',
    etapa: (n, total) => `Etapa ${n} de ${total}`,
    final: 'Llegaste al final del camino',
  },
  en: {
    camino: 'Path of stages',
    aqui: 'You are here',
    arrastra: 'Drag to explore',
    anterior: 'Previous stage',
    siguiente: 'Next stage',
    etapa: (n, total) => `Stage ${n} of ${total}`,
    final: 'You reached the end of the path',
  },
}

const UMBRAL = 6 // px que separan un clic de un arrastre
const MS_SOLTAR = 500 // lo que tarda en acomodarse al soltar

function Flecha({ icono, apagada, ...props }) {
  return (
    <button
      type="button"
      aria-disabled={apagada}
      className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-piedra transition-colors hover:border-bermellon aria-disabled:cursor-default aria-disabled:opacity-40"
      {...props}
    >
      <Icono nombre={icono} tamano={20} />
    </button>
  )
}

// Arrastre con el mouse. Con el dedo se usa el desplazamiento del navegador.
function useArrastre(irA) {
  const inicio = useRef(null)
  const espera = useRef(0)
  const [arrastrando, setArrastrando] = useState(false)

  useEffect(() => () => clearTimeout(espera.current), [])

  function soltar({ currentTarget }) {
    const movido = inicio.current?.movido
    inicio.current = null
    if (!movido) return
    // Pasa a la parada hacia donde se arrastró.
    const avance = currentTarget.scrollLeft / PASO
    irA(movido < 0 ? Math.ceil(avance - 0.2) : Math.floor(avance + 0.2))
    espera.current = setTimeout(() => setArrastrando(false), MS_SOLTAR)
  }

  const eventos = {
    onPointerDown: ({ pointerType, button, clientX, currentTarget }) => {
      if (pointerType !== 'mouse' || button !== 0) return
      inicio.current = { x: clientX, desde: currentTarget.scrollLeft, movido: 0 }
    },
    onPointerMove: ({ clientX, pointerId, currentTarget }) => {
      if (!inicio.current) return
      const { x, desde, movido } = inicio.current
      const lapso = clientX - x
      if (!movido) {
        if (Math.abs(lapso) < UMBRAL) return
        clearTimeout(espera.current)
        currentTarget.setPointerCapture(pointerId)
        setArrastrando(true)
      }
      inicio.current.movido = lapso || movido
      currentTarget.scrollLeft = desde - lapso
    },
    onPointerUp: soltar,
    onPointerCancel: soltar,
  }
  return [arrastrando, eventos]
}

// Camino de montañas que se recorre de lado. La parada del centro es la activa.
function Camino({ etapas }) {
  const idioma = useIdioma()
  const t = TEXTOS[idioma]
  const meta = META[idioma]
  const marco = useRef(null)
  const dragon = useRef(null)
  const barra = useRef(null)
  // Parada a la que se está yendo: así varios toques seguidos se suman.
  const destino = useRef(null)
  const [elegida, setElegida] = useState(0)
  const total = etapas.length + 1 // la última es la meta
  const ultima = total - 1
  const actual = Math.min(elegida, ultima)
  const alFinal = actual === ultima

  function irA(parada) {
    destino.current = Math.max(0, Math.min(ultima, parada))
    marco.current.scrollTo({
      left: destino.current * PASO,
      behavior: 'smooth',
    })
  }

  const mover = (pasos) => irA((destino.current ?? actual) + pasos)
  const [arrastrando, arrastre] = useArrastre(irA)

  function alDesplazar() {
    const avance = Math.max(0, Math.min(ultima, marco.current.scrollLeft / PASO))
    dragon.current.style.transform = `translateY(${alturaEn(avance)}px)`
    barra.current.style.transform = `scaleX(${avance / ultima})`
    setElegida(Math.round(avance))
    if (Math.abs(avance - destino.current) < 0.02) destino.current = null
  }

  useEffect(alDesplazar, [ultima])

  useEffect(() => {
    if (alFinal) descubrirSecreto(SECRETOS.camino)
  }, [alFinal])

  function alPresionarTecla(evento) {
    if (evento.key === 'ArrowRight') mover(1)
    else if (evento.key === 'ArrowLeft') mover(-1)
    else if (evento.key === 'Home') irA(0)
    else if (evento.key === 'End') irA(ultima)
    else return
    evento.preventDefault()
  }

  const olvidarDestino = () => {
    destino.current = null
  }

  return (
    <div
      onKeyDown={alPresionarTecla}
      className="flex w-full max-w-7xl flex-col gap-5"
    >
      <div
        // El foco se marca aquí: dentro lo taparían las montañas.
        className="relative isolate -mx-6 overflow-hidden border-y border-linea bg-sumi outline-offset-2 outline-oro has-[[role=group]:focus-visible]:outline-2 sm:mx-0 sm:rounded-[20px] sm:border-x"
      >
        <div
          ref={marco}
          role="group"
          tabIndex={0}
          aria-label={t.camino}
          onScroll={alDesplazar}
          onWheel={olvidarDestino}
          onTouchStart={olvidarDestino}
          {...arrastre}
          className={`overflow-x-auto overflow-y-hidden overscroll-x-contain outline-none! select-none [scrollbar-width:none] ${
            arrastrando
              ? 'cursor-grabbing'
              : 'cursor-grab snap-x snap-mandatory'
          }`}
        >
          <div
            style={{ width: `calc(100% + ${ultima * PASO}px)`, height: ALTO }}
            className="relative"
          >
            <Paisaje total={total} />
            <ol>
              {etapas.map((etapa, i) => {
                const { id, inicio, fin, tipo, organizacion } = etapa
                const rotulo =
                  periodoLegible(inicio, fin, idioma) ||
                  TIPOS_TRAYECTORIA[tipo]?.[idioma]
                return (
                  <Parada
                    key={id}
                    indice={i}
                    total={total}
                    activa={i === actual}
                    pasada={i <= actual}
                    rotulo={i === actual ? `${rotulo}\u00a0· ${t.aqui}` : rotulo}
                    titulo={enIdioma(etapa, 'titulo', idioma)}
                    detalle={organizacion}
                    alTocar={() => irA(i)}
                  />
                )
              })}
              <Parada
                meta
                indice={ultima}
                total={total}
                activa={alFinal}
                pasada={alFinal}
                rotulo={meta.rotulo}
                titulo={meta.titulo}
                alTocar={() => irA(ultima)}
              />
            </ol>
          </div>
        </div>

        {/* El dragón se queda al centro: el paisaje pasa y él sube o baja. */}
        <div
          ref={dragon}
          aria-hidden="true"
          style={{ transform: `translateY(${alturaDe(0)}px)` }}
          className="pointer-events-none absolute top-0 left-1/2"
        >
          <span className="flex size-14 -translate-1/2 items-center justify-center rounded-full border-2 border-oro bg-sumi">
            <img
              src="/marca/isotipo-reducido-oscuro.svg"
              alt=""
              width="421"
              height="473"
              className="h-auto w-8"
            />
          </span>
        </div>

        <div aria-live="polite" className="absolute top-4 left-4">
          {alFinal && <AvisoSecreto frase={t.final} numero={SECRETOS.camino} />}
        </div>
      </div>

      <div className="flex items-center gap-3 font-titulo text-[0.8125rem] font-bold tracking-[0.16em] text-niebla uppercase sm:gap-4">
        <Flecha
          icono="anterior"
          aria-label={t.anterior}
          apagada={actual === 0}
          onClick={() => mover(-1)}
        />
        <span className="hidden lg:inline">{t.arrastra}</span>
        <Flecha
          icono="siguiente"
          aria-label={t.siguiente}
          apagada={alFinal}
          onClick={() => mover(1)}
        />
        <span
          aria-hidden="true"
          className="h-1 min-w-4 flex-1 overflow-hidden rounded-full bg-sumi-3"
        >
          <span
            ref={barra}
            style={{ transform: 'scaleX(0)' }}
            className="block size-full origin-left bg-bermellon"
          />
        </span>
        <p aria-live="polite" className="shrink-0">
          {t.etapa(actual + 1, total)}
          <span className="sr-only">
            : {alFinal ? meta.titulo : enIdioma(etapas[actual], 'titulo', idioma)}
          </span>
        </p>
      </div>

      {/* Todos los detalles comparten el sitio: el alto no salta al cambiar. */}
      <div className="grid">
        {etapas.map((etapa, i) => (
          <div
            key={etapa.id}
            className={`col-start-1 row-start-1 ${i === actual ? '' : 'invisible'}`}
          >
            <TarjetaEtapa etapa={etapa} idioma={idioma} nivel="h2" />
          </div>
        ))}
        <div
          className={`col-start-1 row-start-1 ${alFinal ? '' : 'invisible'}`}
        >
          <div className="size-full rounded-[14px] border border-dashed border-oro p-5 sm:px-7 sm:py-6">
            <p className="font-titulo text-xs font-bold tracking-[0.14em] text-oro uppercase">
              {meta.rotulo}
            </p>
            <h2 className="mt-1.5 text-xl leading-tight font-bold">
              {meta.titulo}
            </h2>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Camino
