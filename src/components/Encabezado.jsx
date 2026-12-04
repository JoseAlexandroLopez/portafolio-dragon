import { useRef } from 'react'
import { Link } from 'react-router'
import { CV_URL } from '../data/enlaces'
import { SECCIONES } from '../data/secciones'
import { SECRETOS } from '../data/secretos'
import { useCambiarIdioma, useIdioma, useTextos } from '../lib/useIdioma'
import { descubrirSecreto } from '../lib/useSecretos'
import AvisosSecretos from './AvisosSecretos'
import Boton from './Boton'

const IDIOMAS = { es: 'Español', en: 'English' }

// Sol del logo, en partes de la imagen. El radio es un poco mayor, para el dedo.
const SOL = { x: 0.196, y: 0.533, radio: 24 }
const TOQUES_SOL = 7
const ANCHO_LOGO = 160 // lo mínimo que permite la marca

// Siete clics en el sol son un secreto. Con el teclado cuenta cada Enter.
function Logo() {
  const imagen = useRef(null)
  const toques = useRef(0)

  function alTocar({ detail, clientX, clientY }) {
    const { left, top, width, height } = imagen.current.getBoundingClientRect()
    const lejos = Math.hypot(
      clientX - left - width * SOL.x,
      clientY - top - height * SOL.y,
    )
    // El símbolo solo es casi todo sol: ahí vale cualquier punto.
    if (detail > 0 && width >= ANCHO_LOGO && lejos > SOL.radio) return
    toques.current += 1
    if (toques.current < TOQUES_SOL) return
    toques.current = 0
    descubrirSecreto(SECRETOS.sol)
  }

  return (
    <Link
      to={SECCIONES.inicio.ruta}
      onClick={alTocar}
      className="shrink-0 touch-manipulation max-[22.4rem]:px-1"
    >
      {/* Si el logo no cabe (menos de 359 px, o mucho zoom), va el símbolo solo. */}
      <picture>
        <source
          media="(max-width: 22.4rem)"
          srcSet="/marca/isotipo-oscuro.svg"
        />
        <img
          ref={imagen}
          src="/marca/imagotipo-horizontal-oscuro.svg"
          alt={useTextos().encabezado.inicio}
          width={ANCHO_LOGO}
          height="60"
          className="h-auto w-40 max-[22.4rem]:h-11 max-[22.4rem]:w-auto"
        />
      </picture>
    </Link>
  )
}

// El idioma elegido se recuerda y cambia todo el sitio sin recargar.
function SelectorIdioma() {
  const idioma = useIdioma()
  const cambiarIdioma = useCambiarIdioma()

  return (
    <div
      role="group"
      aria-label={useTextos().encabezado.idioma}
      className="flex gap-2"
    >
      {Object.entries(IDIOMAS).map(([clave, nombre]) => {
        const activo = clave === idioma
        return (
          <button
            key={clave}
            type="button"
            lang={clave}
            aria-label={`${clave.toUpperCase()}, ${nombre}`}
            aria-pressed={activo}
            onClick={() => cambiarIdioma(clave)}
            className={`hundible size-11 cursor-pointer rounded-lg text-sm font-semibold hover:text-oro ${
              activo
                ? 'text-oro underline decoration-2 underline-offset-8'
                : 'text-niebla'
            }`}
          >
            {clave.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}

// Si todavía no hay PDF, el botón sale apagado.
function BotonCv() {
  const texto = useTextos().encabezado.cv
  const destino = CV_URL ? { href: CV_URL, download: true } : { disabled: true }

  return (
    <Boton
      variante="secundario"
      aria-label={texto}
      className="px-3! sm:px-6!"
      {...destino}
    >
      <span className="sm:hidden">CV</span>
      <span className="hidden sm:inline">{texto}</span>
    </Boton>
  )
}

// En pantallas muy bajas (celular echado o mucho zoom) no se queda fijo: taparía
// casi todo.
function Encabezado() {
  return (
    <header className="sticky top-0 z-20 flex h-19 items-center justify-between gap-3 border-b border-linea bg-sumi px-4 max-lg:[@media(max-height:26rem)]:static sm:px-6">
      <Logo />
      <AvisosSecretos />
      <div className="flex items-center gap-2 sm:gap-4">
        <SelectorIdioma />
        <BotonCv />
      </div>
    </header>
  )
}

export default Encabezado
