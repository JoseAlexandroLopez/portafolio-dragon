import { useEffect, useRef, useState } from 'react'
import {
  ANCHO_ARO,
  AROS,
  BALON,
  CANCHA,
  guia,
  simular,
  TABLERO,
} from '../../lib/lanzamiento'
import { useIdioma } from '../../lib/useIdioma'
import { useMovimientoReducido } from '../../lib/useMovimientoReducido'
import { descubrirSecreto, SECRETOS } from '../../lib/useSecretos'
import AvisoSecreto from '../AvisoSecreto'
import Boton from '../Boton'

const TEXTOS = {
  es: {
    cancha: 'Cancha de básquet con un balón y un aro',
    angulo: 'Ángulo',
    fuerza: 'Fuerza',
    lanzar: 'Lanzar',
    marcador: (n, racha, mejor) =>
      `Encestes: ${n} · Racha: ${racha} · Mejor racha: ${mejor}`,
    canasta: 'Canasta. El aro se mueve: apunta otra vez.',
    fallo: 'Casi. Cambia el ángulo o la fuerza.',
    logro: 'Tres seguidas',
  },
  en: {
    cancha: 'Basketball court with a ball and a hoop',
    angulo: 'Angle',
    fuerza: 'Power',
    lanzar: 'Shoot',
    marcador: (n, racha, mejor) =>
      `Baskets: ${n} · Streak: ${racha} · Best streak: ${mejor}`,
    canasta: 'Basket. The hoop moves: aim again.',
    fallo: 'So close. Change the angle or the power.',
    logro: 'Three in a row',
  },
}

const LIMITES = { angulo: [20, 85], fuerza: [0, 100] }
const INICIO = { angulo: 45, fuerza: 40 }
const JALON_MINIMO = 14 // menos que esto es un toque, no un tiro
const JALON_MAXIMO = 110 // aquí la fuerza llega a 100
const BALON_MAXIMO = 45 // lo que se aparta el balón al jalarlo
const MS_ESTELA = 900 // con menos movimiento, lo que se ve el recorrido
const PARA_SECRETO = 3

const limitar = (valor, [minimo, maximo]) =>
  Math.round(Math.max(minimo, Math.min(maximo, valor)))

const SITIO = `translate(${BALON.x} ${BALON.y})`

function Aro({ aro }) {
  const derecha = aro.x + ANCHO_ARO
  const tablero = derecha + TABLERO.aparte
  return (
    <g fill="none" strokeWidth="4" strokeLinecap="round">
      <path
        d={`M${aro.x + 4} ${aro.y}l10 34h${ANCHO_ARO - 28}l10-34M${aro.x + 20} ${aro.y}l-2 34M${derecha - 20} ${aro.y}l2 34M${aro.x + 9} ${aro.y + 17}h${ANCHO_ARO - 18}`}
        strokeWidth="2"
        className="stroke-niebla"
      />
      <path d={`M${aro.x} ${aro.y}H${tablero}`} className="stroke-oro" />
      <path
        d={`M${tablero + 2} ${aro.y - TABLERO.arriba}V${aro.y + TABLERO.abajo}`}
        strokeWidth="6"
        className="stroke-washi"
      />
      <path
        d={`M${tablero + 2} ${aro.y}h12V${CANCHA.piso}`}
        strokeWidth="3"
        className="stroke-piedra"
      />
    </g>
  )
}

function Balon() {
  const r = BALON.radio
  return (
    <>
      <circle r={r} className="fill-bermellon" />
      <g fill="none" strokeWidth="1.8" className="stroke-sumi">
        <path d={`M0 ${-r}V${r}M${-r} 0H${r}`} />
        <path
          d={`M${-r * 0.7} ${-r * 0.7}Q0 0 ${-r * 0.7} ${r * 0.7}M${r * 0.7} ${-r * 0.7}Q0 0 ${r * 0.7} ${r * 0.7}`}
        />
      </g>
    </>
  )
}

function Control({ nombre, valor, unidad, limites, alCambiar }) {
  return (
    <label className="flex min-w-0 flex-[1_1_8rem] flex-col">
      <span className="flex justify-between gap-2 font-titulo text-sm font-bold">
        {nombre}
        <span>
          {valor}
          {unidad}
        </span>
      </span>
      <input
        type="range"
        min={limites[0]}
        max={limites[1]}
        value={valor}
        onChange={({ target }) => alCambiar(Number(target.value))}
        className="h-11 w-full cursor-pointer accent-bermellon-osc"
      />
    </label>
  )
}

// Se lanza jalando el balón hacia atrás, o con los controles y el botón.
function Basquet({ texto, reto }) {
  const t = TEXTOS[useIdioma()]
  const reducido = useMovimientoReducido()
  const cancha = useRef(null)
  const balon = useRef(null)
  const cuadro = useRef(0)
  const espera = useRef(0)
  const [tiro, setTiro] = useState(INICIO)
  const [jalon, setJalon] = useState(null) // { x, y } mientras se jala
  const [volando, setVolando] = useState(false)
  const [estela, setEstela] = useState(null)
  const [lanzados, setLanzados] = useState(0)
  const [marca, setMarca] = useState({ encestes: 0, racha: 0, mejor: 0 })
  const [resultado, setResultado] = useState(null) // 'canasta' o 'fallo'
  const [aro, setAro] = useState(AROS[0])
  const logro = marca.racha >= PARA_SECRETO

  useEffect(
    () => () => {
      cancelAnimationFrame(cuadro.current)
      clearTimeout(espera.current)
    },
    [],
  )

  function anotar(entro) {
    const racha = entro ? marca.racha + 1 : 0
    setResultado(entro ? 'canasta' : 'fallo')
    setMarca({
      encestes: marca.encestes + (entro ? 1 : 0),
      racha,
      mejor: Math.max(marca.mejor, racha),
    })
    if (racha >= PARA_SECRETO) descubrirSecreto(SECRETOS.encestar)
  }

  function terminar(entro) {
    if (entro) setAro(AROS[(marca.encestes + 1) % AROS.length])
    setEstela(null)
    setVolando(false)
    setLanzados(lanzados + 1)
  }

  // El tiro se calcula entero y después se muestra cuadro por cuadro.
  function lanzar({ angulo, fuerza }) {
    if (volando) return
    const { puntos, enceste } = simular(angulo, fuerza, aro)
    const entro = enceste >= 0
    const aviso = entro ? enceste : puntos.length - 1
    const inicio = performance.now()
    let avisado = false
    setJalon(null)
    setResultado(null)
    setVolando(true)

    if (reducido) {
      setEstela(puntos)
      anotar(entro)
      espera.current = setTimeout(() => terminar(entro), MS_ESTELA)
      return
    }

    function dibujar(ahora) {
      const i = Math.max(0, Math.floor(((ahora - inicio) * 60) / 1000))
      const punto = puntos[Math.min(i, puntos.length - 1)]
      balon.current.setAttribute(
        'transform',
        `translate(${punto.x} ${punto.y}) rotate(${i * 7})`,
      )
      if (!avisado && i >= aviso) {
        avisado = true
        anotar(entro)
      }
      if (i < puntos.length - 1) cuadro.current = requestAnimationFrame(dibujar)
      else terminar(entro)
    }
    cuadro.current = requestAnimationFrame(dibujar)
  }

  // Del punto tocado a lo que se jaló, en medidas del dibujo.
  function jalonDe({ clientX, clientY }) {
    const { left, top, width } = cancha.current.getBoundingClientRect()
    const escala = CANCHA.ancho / width
    return {
      x: (clientX - left) * escala - BALON.x,
      y: (clientY - top) * escala - BALON.y,
    }
  }

  function empezar(evento) {
    if (evento.button !== 0 || volando) return
    evento.currentTarget.setPointerCapture(evento.pointerId)
    setJalon({ x: 0, y: 0 })
  }

  // El tiro sale hacia el lado contrario de donde se jala.
  function seguir(evento) {
    if (!jalon) return
    const nuevo = jalonDe(evento)
    const largo = Math.hypot(nuevo.x, nuevo.y)
    setJalon(nuevo)
    if (largo < JALON_MINIMO) return
    setTiro({
      angulo: limitar(
        (Math.atan2(nuevo.y, -nuevo.x) * 180) / Math.PI,
        LIMITES.angulo,
      ),
      fuerza: limitar((largo / JALON_MAXIMO) * 100, LIMITES.fuerza),
    })
  }

  function soltar() {
    if (!jalon) return
    const largo = Math.hypot(jalon.x, jalon.y)
    setJalon(null)
    if (largo >= JALON_MINIMO) lanzar(tiro)
  }

  function transformBalon() {
    if (!jalon) return SITIO
    const largo = Math.hypot(jalon.x, jalon.y)
    const parte = largo > BALON_MAXIMO ? BALON_MAXIMO / largo : 1
    return `translate(${BALON.x + jalon.x * parte} ${BALON.y + jalon.y * parte})`
  }

  return (
    <div className="flex flex-wrap items-center gap-5">
      <div
        ref={cancha}
        className="relative aspect-4/3 min-w-0 max-xl:max-w-md flex-[2_1_20rem] overflow-hidden rounded-xl bg-sumi"
      >
        <svg
          role="img"
          aria-label={t.cancha}
          viewBox={`0 0 ${CANCHA.ancho} ${CANCHA.alto}`}
          className="size-full select-none"
        >
          <path
            d={`M0 ${CANCHA.piso}H${CANCHA.ancho}`}
            strokeWidth="3"
            className="stroke-linea"
          />
          <Aro key={aro.x} aro={aro} />
          {!volando &&
            guia(tiro.angulo, tiro.fuerza).map(({ x, y }, i) => (
              <circle key={i} cx={x} cy={y} r="3" className="fill-niebla" />
            ))}
          {estela && (
            <polyline
              points={estela.map(({ x, y }) => `${x},${y}`).join(' ')}
              fill="none"
              strokeWidth="3"
              strokeDasharray="1 9"
              strokeLinecap="round"
              className="stroke-oro"
            />
          )}
          {/* Con cada tiro nace un balón nuevo en su sitio. */}
          <g key={lanzados} ref={balon} transform={transformBalon()}>
            <Balon />
          </g>
        </svg>
        {/* Agarre del balón. Con el teclado se usan los controles de abajo. */}
        <div
          aria-hidden="true"
          onPointerDown={empezar}
          onPointerMove={seguir}
          onPointerUp={soltar}
          onPointerCancel={() => setJalon(null)}
          style={{
            left: `${(BALON.x / CANCHA.ancho) * 100}%`,
            top: `${(BALON.y / CANCHA.alto) * 100}%`,
          }}
          className={`absolute size-16 -translate-1/2 touch-none rounded-full ${
            volando ? '' : jalon ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        />
        <div
          aria-live="polite"
          className="pointer-events-none absolute top-3 left-3"
        >
          {logro && (
            <AvisoSecreto frase={t.logro} numero={SECRETOS.encestar} />
          )}
        </div>
      </div>

      <div className="flex min-w-0 flex-[1_1_10rem] flex-col gap-4">
        {texto && <p className="wrap-anywhere">{texto}</p>}
        <p>{reto}</p>
        <div>
          <p className="font-titulo text-sm font-bold">
            {t.marcador(marca.encestes, marca.racha, marca.mejor)}
          </p>
          {/* Guarda su sitio: así la tarjeta no salta. */}
          <p aria-live="polite" className="min-h-6 text-sm">
            {resultado && t[resultado]}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5">
          <Control
            nombre={t.angulo}
            valor={tiro.angulo}
            unidad="°"
            limites={LIMITES.angulo}
            alCambiar={(angulo) => setTiro({ ...tiro, angulo })}
          />
          <Control
            nombre={t.fuerza}
            valor={tiro.fuerza}
            unidad=" %"
            limites={LIMITES.fuerza}
            alCambiar={(fuerza) => setTiro({ ...tiro, fuerza })}
          />
        </div>
        <Boton
          className="self-start"
          aria-disabled={volando}
          onClick={() => lanzar(tiro)}
        >
          {t.lanzar}
        </Boton>
      </div>
    </div>
  )
}

export default Basquet
