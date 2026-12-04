import { useEffect, useRef, useState } from 'react'
import { useTextos } from '../../lib/useIdioma'
import Boton from '../Boton'

const ROUNDS = 3
const MS_ROUND = 3 * 60 * 1000
const MS_REVISAR = 200
const RADIO = 84
const VUELTA = 2 * Math.PI * RADIO

// 125000 -> "2:05"
function reloj(ms) {
  const segundos = Math.ceil(ms / 1000)
  return `${Math.floor(segundos / 60)}:${String(segundos % 60).padStart(2, '0')}`
}

// Temporizador de tres rounds. Se mide contra la hora del equipo: no se atrasa
// aunque la pestaña quede en segundo plano.
function Box({ texto }) {
  const t = useTextos().hobbies.box
  const [hechos, setHechos] = useState(0)
  const [restante, setRestante] = useState(MS_ROUND)
  const [corriendo, setCorriendo] = useState(false)
  const final = useRef(0)
  const principal = useRef(null)
  const completo = hechos === ROUNDS
  const round = Math.min(hechos + 1, ROUNDS)
  const sinEmpezar = restante === MS_ROUND

  useEffect(() => {
    if (!corriendo) return
    const revision = setInterval(() => {
      const queda = final.current - Date.now()
      if (queda > 0) {
        setRestante(queda)
        return
      }
      setCorriendo(false)
      setHechos(hechos + 1)
      setRestante(hechos + 1 === ROUNDS ? 0 : MS_ROUND)
    }, MS_REVISAR)
    return () => clearInterval(revision)
  }, [corriendo, hechos])

  function alternar() {
    if (corriendo) setRestante(Math.max(0, final.current - Date.now()))
    else final.current = Date.now() + restante
    setCorriendo(!corriendo)
  }

  function reiniciar() {
    setCorriendo(false)
    setHechos(0)
    setRestante(MS_ROUND)
    // "Reiniciar" desaparece: el foco pasa al botón que queda.
    principal.current.focus({ preventScroll: true })
  }

  let accion = t.seguir
  if (corriendo) accion = t.pausar
  else if (sinEmpezar) accion = t.iniciar(round)

  return (
    <div className="@container flex flex-1 flex-col justify-center">
      <div className="flex flex-col items-start gap-6 @lg:flex-row @lg:items-center">
        <div className="relative size-56 shrink-0">
          <svg
            viewBox="0 0 196 196"
            fill="none"
            strokeWidth="12"
            aria-hidden="true"
            className="size-full -rotate-90"
          >
            <circle cx="98" cy="98" r={RADIO} className="stroke-bermellon-osc" />
            {restante > 0 && (
              <circle
                cx="98"
                cy="98"
                r={RADIO}
                strokeLinecap="round"
                strokeDasharray={VUELTA}
                strokeDashoffset={VUELTA * (1 - restante / MS_ROUND)}
                className="stroke-sumi"
              />
            )}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center font-titulo font-bold">
            <span
              role="timer"
              aria-label={t.reloj(round)}
              className="text-[2.75rem] leading-none tabular-nums"
            >
              {reloj(restante)}
            </span>
            <span className="mt-1.5 text-xs tracking-[0.2em] uppercase">
              {t.round(round, ROUNDS)}
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_10rem] flex-col items-start gap-3.5">
          <p className="wrap-anywhere">{texto}</p>
          <div aria-hidden="true" className="flex gap-2">
            {Array.from({ length: ROUNDS }, (_, i) => (
              <span
                key={i}
                className={`h-2 w-8.5 rounded-sm ${
                  i < hechos ? 'bg-sumi' : 'bg-bermellon-osc'
                }`}
              />
            ))}
          </div>
          <p aria-live="polite" className="min-h-6 font-bold">
            {completo
              ? t.listo
              : hechos > 0 && sinEmpezar && !corriendo && t.termino(hechos, ROUNDS)}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {/* Es el mismo botón hasta el final: no pierde el foco. */}
            <Boton
              ref={principal}
              variante="oscuro"
              onClick={completo ? reiniciar : alternar}
            >
              {completo ? t.reiniciar : accion}
            </Boton>
            {!completo && (hechos > 0 || corriendo || !sinEmpezar) && (
              <Boton variante="borde" onClick={reiniciar}>
                {t.reiniciar}
              </Boton>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Box
