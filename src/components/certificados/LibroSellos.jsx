import { useId, useRef, useState } from 'react'
import { enIdioma } from '../../lib/enIdioma'
import { useCertificados } from '../../lib/useDatos'
import { useIdioma, useTextos } from '../../lib/useIdioma'
import { useMovimientoReducido } from '../../lib/useMovimientoReducido'
import Aparece from '../Aparece'
import EstadoError from '../estados/EstadoError'
import EstadoVacio from '../estados/EstadoVacio'
import Esqueleto from '../estados/Esqueleto'
import TarjetaCertificado from '../TarjetaCertificado'
import Sello from './Sello'

const COLORES = ['bermellon', 'sumi']
const GIROS = ['rotate-0', '-rotate-5', 'rotate-4', '-rotate-3', 'rotate-5']
const COLUMNAS = 3
const MINIMO = 6 // sellos que se ven, contando los pendientes

const TECLAS = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }

const enVuelta = (lista, i) => lista[i % lista.length]
const dosCifras = (n) => String(n).padStart(2, '0')

// Los que faltan para completar las filas de la página.
function pendientesDe(total) {
  return Math.max(MINIMO, Math.ceil(total / COLUMNAS) * COLUMNAS) - total
}

// En la página izquierda, los sellos; en la derecha, el que está abierto.
function Libro({ certificados }) {
  const idioma = useIdioma()
  const t = useTextos().certificados
  const reducido = useMovimientoReducido()
  const id = useId()
  const idPanel = `${id}-panel`
  const idDe = (i) => `${id}-sello-${i}`
  const botones = useRef([])
  const panel = useRef(null)
  const [elegido, setElegido] = useState(0)
  // Sube cada vez que se abre un sello: así cae también si ya estaba abierto.
  const [aperturas, setAperturas] = useState(0)
  const total = certificados.length
  // Por si al actualizar los datos quedan menos.
  const abierto = elegido % total
  const certificado = certificados[abierto]

  function abrir(i) {
    setElegido(i)
    setAperturas(aperturas + 1)
  }

  function alTocar(i) {
    abrir(i)
    // En el celular el detalle queda debajo: se acerca para que se vea.
    requestAnimationFrame(() =>
      panel.current?.scrollIntoView({
        block: 'nearest',
        behavior: reducido ? 'auto' : 'smooth',
      }),
    )
  }

  function alPresionarTecla(evento) {
    let i = abierto
    if (evento.key in TECLAS) i = abierto + TECLAS[evento.key]
    else if (evento.key === 'Home') i = 0
    else if (evento.key === 'End') i = total - 1
    else return

    evento.preventDefault()
    i = (i + total) % total
    abrir(i)
    botones.current[i].focus()
  }

  return (
    <div className="w-full max-w-7xl">
      <p className="font-titulo font-bold">
        {t.reunidos(total)}
        {total > 1 && ` · ${t.toca}`}
      </p>
      <Aparece className="mt-5 grid grid-cols-1 rounded-2xl border-2 border-sumi bg-washi-2 xl:grid-cols-[1.15fr_1fr]">
        <div className="grid content-start grid-cols-3 gap-x-3 gap-y-6 border-b-2 border-dashed border-sumi/25 px-4 py-7 sm:gap-x-6 sm:p-9 xl:border-r-2 xl:border-b-0">
          <div
            role="tablist"
            aria-label={t.sellos}
            onKeyDown={alPresionarTecla}
            className="contents"
          >
            {certificados.map((fila, i) => {
              const activo = i === abierto
              return (
                <button
                  key={fila.id}
                  ref={(boton) => {
                    botones.current[i] = boton
                  }}
                  id={idDe(i)}
                  type="button"
                  role="tab"
                  aria-selected={activo}
                  aria-controls={idPanel}
                  tabIndex={activo ? 0 : -1}
                  onClick={() => alTocar(i)}
                  className="group flex min-w-0 cursor-pointer flex-col items-center gap-3 rounded-lg p-1 font-texto outline-offset-4"
                >
                  <Sello
                    siglas={fila.siglas}
                    color={enVuelta(COLORES, i)}
                    className={`w-19 outline-3 outline-offset-3 transition-transform motion-safe:group-hover:scale-105 motion-safe:group-active:scale-95 sm:w-22 ${enVuelta(GIROS, i)} ${
                      activo ? 'outline-bermellon-osc' : 'outline-transparent'
                    }`}
                  />
                  <span className="w-full text-[0.8125rem] leading-snug">
                    {fila.fecha?.slice(0, 4)}
                    <span className="line-clamp-3 font-bold wrap-anywhere hyphens-auto">
                      {enIdioma(fila, 'nombre', idioma)}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
          {Array.from({ length: pendientesDe(total) }, (_, i) => (
            <div
              key={i}
              aria-hidden="true"
              className="flex flex-col items-center gap-3 p-1 text-center text-[0.8125rem] leading-snug text-piedra"
            >
              <span className="flex aspect-square w-19 items-center justify-center rounded-[11%] border-2 border-dashed border-niebla font-titulo text-[1.75rem] font-semibold sm:w-22">
                +
              </span>
              {t.pendiente}
            </div>
          ))}
        </div>
        <div
          ref={panel}
          id={idPanel}
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={idDe(abierto)}
          className="min-w-0 scroll-mt-24 scroll-mb-20 rounded-xl px-5 py-7 sm:p-9 lg:scroll-mb-4"
        >
          <TarjetaCertificado
            key={aperturas}
            selloLuego={aperturas === 0}
            certificado={certificado}
            idioma={idioma}
            numero={dosCifras(abierto + 1)}
            color={enVuelta(COLORES, abierto)}
          />
        </div>
      </Aparece>
    </div>
  )
}

// Contenido de la sección Certificados.
function LibroSellos() {
  const { data, isPending, isLoadingError, refetch } = useCertificados()

  if (isPending) return <Esqueleto seccion="certificados" />
  if (isLoadingError) return <EstadoError alReintentar={refetch} />
  if (data.length === 0) return <EstadoVacio seccion="certificados" papel />
  return <Libro certificados={data} />
}

export default LibroSellos
