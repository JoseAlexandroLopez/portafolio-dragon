import { useEffect, useRef, useState } from 'react'
import { SECRETOS } from '../../data/secretos'
import {
  CASILLAS,
  casillaEn,
  columnaDe,
  filaDe,
  jugadasDe,
  MATE,
  POSICION,
} from '../../lib/ajedrez'
import { useTextos } from '../../lib/useIdioma'
import { descubrirSecreto } from '../../lib/useSecretos'
import Boton from '../Boton'
import Pieza from './Pieza'

const MS_VOLVER = 900 // lo que se ve una jugada que no es mate
const FLECHAS = {
  ArrowRight: [1, 0],
  ArrowLeft: [-1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

// Mueve una pieza. Si en la casilla había otra, la captura.
function mover(piezas, id, casilla) {
  return piezas
    .filter((pieza) => pieza.casilla !== casilla)
    .map((pieza) => (pieza.id === id ? { ...pieza, casilla } : pieza))
}

function Ajedrez({ texto, reto }) {
  const t = useTextos().hobbies.ajedrez
  const [piezas, setPiezas] = useState(POSICION)
  const [elegida, setElegida] = useState(null)
  // 'juega', 'mal' (mientras se ve la jugada que falló) o 'mate'
  const [estado, setEstado] = useState('juega')
  const [fallo, setFallo] = useState(false)
  const [foco, setFoco] = useState('d1')
  const tablero = useRef(null)
  const espera = useRef(0)

  useEffect(() => () => clearTimeout(espera.current), [])

  const activa = piezas.find((pieza) => pieza.id === elegida)
  const posibles = activa ? jugadasDe(activa, piezas) : []

  function jugar(id, casilla) {
    setPiezas(mover(piezas, id, casilla))
    setElegida(null)
    if (id === MATE.id && casilla === MATE.casilla) {
      setEstado('mate')
      return true
    }
    setEstado('mal')
    setFallo(true)
    espera.current = setTimeout(() => {
      setPiezas(POSICION)
      setEstado('juega')
    }, MS_VOLVER)
    return false
  }

  function tocar(casilla) {
    setFoco(casilla)
    if (estado !== 'juega') return
    if (posibles.includes(casilla)) {
      // Solo cuenta sin ver la respuesta.
      if (jugar(elegida, casilla)) descubrirSecreto(SECRETOS.mate)
      return
    }
    const roja = piezas.find((p) => p.casilla === casilla && p.bando === 'rojas')
    setElegida(roja && roja.id !== elegida ? roja.id : null)
  }

  function verRespuesta() {
    clearTimeout(espera.current)
    setPiezas(mover(POSICION, MATE.id, MATE.casilla))
    setElegida(null)
    setEstado('mate')
  }

  function otraVez() {
    setPiezas(POSICION)
    setEstado('juega')
    setFallo(false)
  }

  function alPresionarTecla(evento) {
    const flecha = FLECHAS[evento.key]
    if (evento.key === 'Escape') setElegida(null)
    if (!flecha) return
    evento.preventDefault()
    const destino = casillaEn(
      columnaDe(foco) + flecha[0],
      filaDe(foco) + flecha[1],
    )
    if (!destino) return
    setFoco(destino)
    tablero.current.children[CASILLAS.indexOf(destino)].focus()
  }

  function nombrar(casilla) {
    const pieza = piezas.find((p) => p.casilla === casilla)
    const contenido = pieza
      ? t.piezas[pieza.bando][pieza.tipo]
      : t.vacia
    const extra = posibles.includes(casilla) ? `, ${t.posible}` : ''
    return `${casilla}, ${contenido}${extra}`
  }

  const mensaje =
    estado === 'mate' ? t.mate : fallo && !activa ? t.fallo : t.pista

  return (
    <div className="flex flex-wrap items-center gap-5">
      {/* En el celular sale del margen de la tarjeta: cada casilla mide 44 px. */}
      <div className="-mx-5 flex w-[calc(100%+2.5rem)] justify-center sm:mx-0 sm:w-auto">
        <div className="relative aspect-square w-88 max-w-full shrink-0 overflow-hidden rounded-lg">
          <div
            ref={tablero}
            role="group"
            aria-label={t.tablero}
            onKeyDown={alPresionarTecla}
            className="grid size-full grid-cols-8 [--foco:var(--color-sumi)]"
          >
            {CASILLAS.map((casilla) => {
              const oscura = (columnaDe(casilla) + filaDe(casilla)) % 2 === 1
              const marcada = activa?.casilla === casilla
              const vencido = estado === 'mate' && casilla === MATE.rey
              const fondo = vencido
                ? 'bg-bermellon'
                : marcada
                  ? 'bg-oro'
                  : oscura
                    ? 'bg-niebla'
                    : 'bg-washi-2'
              return (
                <button
                  key={casilla}
                  type="button"
                  tabIndex={casilla === foco ? 0 : -1}
                  aria-label={nombrar(casilla)}
                  aria-pressed={marcada}
                  onClick={() => tocar(casilla)}
                  className={`relative flex aspect-square min-w-0 cursor-pointer items-center justify-center -outline-offset-3! transition-colors ${fondo}`}
                >
                  {marcada && (
                    <span className="absolute inset-0.5 rounded-full border-2 border-sumi" />
                  )}
                  {posibles.includes(casilla) && (
                    <span className="size-3 rounded-full bg-sumi/70" />
                  )}
                </button>
              )
            })}
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {piezas.map(({ id, tipo, bando, casilla }) => (
              <span
                key={id}
                style={{
                  transform: `translate(${columnaDe(casilla) * 100}%, ${filaDe(casilla) * 100}%)`,
                }}
                className="absolute top-0 left-0 size-1/8 p-[0.4%] transition-transform duration-300 ease-out"
              >
                <Pieza tipo={tipo} bando={bando} />
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-w-0 flex-[1_1_10rem] flex-col items-start gap-4">
        <p className="wrap-anywhere">
          {texto} <strong>{reto}</strong>
        </p>
        <p aria-live="polite" className={estado === 'mate' ? 'font-bold' : ''}>
          {mensaje}
        </p>
        <Boton
          variante="oscuro"
          onClick={estado === 'mate' ? otraVez : verRespuesta}
        >
          {estado === 'mate' ? t.otraVez : t.ver}
        </Boton>
      </div>
    </div>
  )
}

export default Ajedrez
