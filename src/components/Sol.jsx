import { useRef } from 'react'
import { AREAS } from '../data/proyectos'
import { useIdioma } from '../lib/useIdioma'
import { useEnPantalla } from '../lib/useEnPantalla'

const TEXTOS = {
  es: { areas: 'Áreas', nivel: (n) => `nivel ${n} de 5` },
  en: { areas: 'Areas', nivel: (n) => `level ${n} of 5` },
}

// Medidas del dibujo. El centro del sol es el punto 0,0.
const DISCO = 78
const BASE = 64 // donde nace la llama, debajo del disco
const POR_NIVEL = 25.5 // lo que crece la llama con cada nivel de profundidad
const LIMITE = DISCO + POR_NIVEL * 5 + 6

// Llama que apunta hacia arriba, curva como las púas del dragón del logo.
// Las más cortas también son más angostas y menos curvas: así no se deforman.
function trazo(nivel, ancho) {
  const punta = DISCO + POR_NIVEL * nivel
  const alto = punta - BASE
  const parte = nivel / 5
  const base = ancho * (0.65 + 0.35 * parte)
  const curva = ancho * 0.7 * parte
  return [
    `M ${-base} ${-BASE}`,
    `C ${-base * 1.5} ${-BASE - alto * 0.5} ${curva - base * 1.2} ${-BASE - alto * 0.8} ${curva} ${-punta}`,
    `C ${curva - base * 0.25} ${-BASE - alto * 0.72} ${base * 1.7} ${-BASE - alto * 0.45} ${base} ${-BASE}`,
    'Z',
  ].join(' ')
}

// Con pocas áreas las llamas no se ensanchan sin límite.
function anchoDe(total) {
  return total > 1 ? Math.min(30, BASE * Math.sin(Math.PI / total)) : 30
}

// Sitio del botón de cada área alrededor del sol, en porcentaje.
function sitioDe(giro) {
  const angulo = ((giro - 90) * Math.PI) / 180
  return {
    '--x': `${50 + 39.6 * Math.cos(angulo)}%`,
    '--y': `${50 + 44.6 * Math.sin(angulo)}%`,
  }
}

const TECLAS = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
}

// Sol con una llama por área y un botón para elegir cada una.
// La silueta gris llega al nivel 5; la parte de color, al nivel del área.
// Si el espacio es angosto, los botones van debajo del sol.
function Sol({ areas, elegida, alElegir, idDe, idPanel }) {
  const idioma = useIdioma()
  const t = TEXTOS[idioma]
  const [marco, vista] = useEnPantalla()
  const botones = useRef([])
  const total = areas.length
  const ancho = anchoDe(total)
  const giroDe = (i) => (360 / total) * i

  function alPresionarTecla(evento) {
    let i = elegida
    if (evento.key in TECLAS) i = elegida + TECLAS[evento.key]
    else if (evento.key === 'Home') i = 0
    else if (evento.key === 'End') i = total - 1
    else return

    evento.preventDefault()
    i = (i + total) % total
    alElegir(i)
    botones.current[i].focus()
  }

  return (
    <div ref={marco} className="@container w-full">
      <div className="relative flex flex-col items-center gap-6 @min-[34rem]:aspect-72/56">
        <svg
          viewBox={`${-LIMITE} ${-LIMITE} ${LIMITE * 2} ${LIMITE * 2}`}
          aria-hidden="true"
          className="w-full max-w-90 @min-[34rem]:absolute @min-[34rem]:top-1/2 @min-[34rem]:left-1/2 @min-[34rem]:w-[60%] @min-[34rem]:max-w-none @min-[34rem]:-translate-1/2"
        >
          {areas.map(({ area, profundidad }, i) => (
            <g
              key={area}
              transform={`rotate(${giroDe(i)})`}
              onClick={() => alElegir(i)}
              className="cursor-pointer"
            >
              <path
                d={trazo(5, ancho)}
                className={`fill-sumi-3 ${i === elegida ? 'stroke-oro' : 'stroke-none'}`}
                strokeWidth="2"
              />
              {profundidad > 0 && (
                <path
                  d={trazo(profundidad, ancho)}
                  style={{ '--espera': `${i * 60}ms` }}
                  className={`transition-transform duration-500 ease-out motion-safe:delay-(--espera) ${
                    vista ? 'scale-100' : 'scale-0'
                  } ${i === elegida ? 'fill-oro' : 'fill-bermellon'}`}
                />
              )}
            </g>
          ))}
          <circle
            r={DISCO}
            strokeWidth="8"
            className="fill-bermellon stroke-sumi"
          />
        </svg>

        <div
          role="tablist"
          aria-label={t.areas}
          onKeyDown={alPresionarTecla}
          className="flex flex-wrap justify-center gap-2 @min-[34rem]:pointer-events-none @min-[34rem]:absolute @min-[34rem]:inset-0"
        >
          {areas.map(({ area, profundidad }, i) => {
            const activa = i === elegida
            return (
              <button
                key={area}
                ref={(boton) => {
                  botones.current[i] = boton
                }}
                id={idDe(i)}
                type="button"
                role="tab"
                aria-selected={activa}
                aria-controls={idPanel}
                tabIndex={activa ? 0 : -1}
                onClick={() => alElegir(i)}
                style={sitioDe(giroDe(i))}
                className={`min-h-11 cursor-pointer rounded-full border px-3.5 text-[0.8125rem] font-bold tracking-[0.08em] uppercase @min-[34rem]:pointer-events-auto @min-[34rem]:absolute @min-[34rem]:top-(--y) @min-[34rem]:left-(--x) @min-[34rem]:-translate-1/2 ${
                  activa
                    ? 'border-oro bg-oro text-sumi'
                    : 'border-piedra bg-sumi text-washi hover:border-oro'
                }`}
              >
                {AREAS[area]?.[idioma]}
                {profundidad > 0 && (
                  <span className="sr-only">{t.nivel(profundidad)}</span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Sol
