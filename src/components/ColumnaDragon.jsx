import {
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { SECCIONES } from '../data/secciones'
import { olvidarVista, useEnVista } from '../lib/useEnVista'
import { useTextos } from '../lib/useIdioma'
import { useMovimientoReducido } from '../lib/useMovimientoReducido'
import { useLeyenda } from '../lib/useSecretos'
import Icono from './Icono'

const TODAS = Object.entries(SECCIONES)
const EN_COLUMNA = TODAS.filter(([, seccion]) => !seccion.parteDe)
const CLAVE = 'dragon-visitadas'

// Busca qué ícono corresponde a la dirección actual.
// "exacta" es false en las páginas de adentro, como /proyectos/travelia.
function buscarActiva(pathname, hash) {
  const ruta = pathname.replace(/\/+$/, '') || '/'
  const exacta =
    TODAS.find(([, s]) => s.ruta === ruta + hash) ??
    TODAS.find(([, s]) => s.ruta === ruta)
  const [id, seccion] =
    exacta ?? TODAS.find(([, s]) => ruta.startsWith(`${s.ruta}/`)) ?? []

  return { activa: seccion?.parteDe ?? id, exacta: Boolean(exacta) }
}

// La sección activa. Dentro de una página, depende de por dónde se va: en
// Trayectoria, al bajar hasta los sellos pasa a Certificados.
function useActiva() {
  const { pathname, hash, key } = useLocation()
  const vista = useEnVista()
  const deRuta = buscarActiva(pathname, hash)
  useEffect(olvidarVista, [key])

  if (!vista) return deRuta
  const [id] = TODAS.find(([, s]) => s.ancla === vista.ancla)
  const activa = vista.dentro ? id : buscarActiva(pathname, '').activa
  return { activa, exacta: deRuta.exacta && activa === deRuta.activa }
}

function leerVisitadas() {
  try {
    const guardadas = JSON.parse(sessionStorage.getItem(CLAVE))
    return Array.isArray(guardadas) ? guardadas : []
  } catch {
    return []
  }
}

// Recuerda las secciones vistas hasta que se cierra la pestaña.
function useVisitadas(activa) {
  const [visitadas, setVisitadas] = useState(leerVisitadas)

  if (activa && !visitadas.includes(activa)) {
    setVisitadas([...visitadas, activa])
  }

  useEffect(() => {
    try {
      sessionStorage.setItem(CLAVE, JSON.stringify(visitadas))
    } catch {
      // Sin almacenamiento, solo se recuerda hasta recargar.
    }
  }, [visitadas])

  return visitadas
}

const ESTILOS = {
  activa: {
    icono: 'text-bermellon',
    rombo: 'scale-125 border-bermellon bg-bermellon',
  },
  visitada: { icono: 'text-washi', rombo: 'border-washi bg-washi' },
  pendiente: { icono: 'text-niebla', rombo: 'border-niebla bg-sumi' },
}

// Modo leyenda: todo es oro, y la activa se distingue por su fondo.
const ESTILOS_LEYENDA = {
  activa: {
    enlace: 'bg-oro [--foco:var(--color-sumi)]',
    icono: 'text-sumi',
    rombo: 'scale-125 border-sumi bg-sumi',
  },
  visitada: { icono: 'text-oro', rombo: 'border-oro bg-oro' },
  pendiente: { icono: 'text-oro', rombo: 'border-oro bg-sumi' },
}

const RESORTE = { stiffness: 200, damping: 40, restDelta: 0.001 }
const TRAMOS = Array.from({ length: EN_COLUMNA.length }, (_, i) => i)

function RellenoFluido({ avance, color }) {
  const scaleY = useSpring(avance, RESORTE)

  return (
    <m.span
      style={{ scaleY }}
      className={`absolute inset-0 origin-top ${color}`}
    />
  )
}

// Con movimiento reducido nada se estira: cada tramo aparece con un fundido.
function RellenoPorTramos({ avance, color }) {
  const llenosDe = (parte) => Math.round(parte * TRAMOS.length)
  const [llenos, setLlenos] = useState(() => llenosDe(avance.get()))
  useMotionValueEvent(avance, 'change', (parte) => setLlenos(llenosDe(parte)))

  return (
    <span className="absolute inset-0 flex flex-col">
      {TRAMOS.map((i) => (
        <m.span
          key={i}
          initial={false}
          animate={{ opacity: i < llenos ? 1 : 0 }}
          transition={{ duration: 0.15 }}
          className={`flex-1 ${color}`}
        />
      ))}
    </span>
  )
}

// La línea se llena de arriba abajo según cuánto se recorrió la página.
function Linea({ leyenda }) {
  const reducido = useMovimientoReducido()
  const { scrollY, scrollYLength } = useScroll({ trackContentSize: true })
  const avance = useTransform([scrollY, scrollYLength], ([y, largo]) =>
    largo > 0 ? y / largo : 0,
  )
  const Relleno = reducido ? RellenoPorTramos : RellenoFluido

  return (
    <span
      aria-hidden="true"
      className={`absolute inset-y-0 left-[21px] hidden w-0.5 lg:block ${
        leyenda ? 'bg-oro/45' : 'bg-linea'
      }`}
    >
      <Relleno avance={avance} color={leyenda ? 'bg-oro' : 'bg-bermellon'} />
    </span>
  )
}

// El nombre sale al señalar el ícono o al llegar con el teclado. "sinNombre" lo esconde.
function Enlace({
  id,
  seccion,
  estado,
  exacta,
  estilos,
  sinNombre,
  alSenalar,
}) {
  const { ruta, numero, icono } = seccion
  const { nombre } = useTextos().secciones[id]
  const texto = numero ? `${numero} · ${nombre}` : nombre

  return (
    <Link
      to={ruta}
      aria-current={estado === 'activa' ? (exacta ? 'page' : 'true') : undefined}
      aria-label={texto}
      onPointerEnter={alSenalar}
      onFocus={alSenalar}
      className={`group relative flex size-full flex-col items-center justify-center gap-2 -outline-offset-2! lg:flex-row lg:justify-start lg:gap-3 lg:px-4 ${estilos.enlace ?? ''}`}
    >
      <span
        className={`size-2.5 shrink-0 rotate-45 border-2 transition-transform lg:size-3 ${estilos.rombo}`}
      />
      <Icono
        nombre={icono}
        tamano={20}
        className={`transition-[scale] duration-120 ease-out motion-safe:group-active:scale-85 ${estilos.icono}`}
      />
      {/* Con relleno y no margen: el mouse puede pasar del ícono al nombre. */}
      <span
        aria-hidden="true"
        className={`absolute left-full hidden pl-2 ${
          sinNombre ? '' : 'lg:group-hover:block lg:group-focus-visible:block'
        }`}
      >
        <span className="block rounded-lg border border-linea bg-sumi-2 px-3 py-1 font-titulo text-sm whitespace-nowrap text-washi">
          {texto}
        </span>
      </span>
    </Link>
  )
}

// Esc esconde los nombres hasta que se señale otro ícono.
function useSinNombres() {
  const [sinNombres, setSinNombres] = useState(false)

  useEffect(() => {
    function alPresionar({ key }) {
      if (key === 'Escape') setSinNombres(true)
    }
    window.addEventListener('keydown', alPresionar)
    return () => window.removeEventListener('keydown', alPresionar)
  }, [])

  return { sinNombre: sinNombres, alSenalar: () => setSinNombres(false) }
}

// Columna a la izquierda; en celulares y tabletas (menos de 1024 px), barra inferior.
function ColumnaDragon() {
  const t = useTextos().comunes
  const { activa, exacta } = useActiva()
  const visitadas = useVisitadas(activa)
  const leyenda = useLeyenda()
  const nombres = useSinNombres()
  const estilos = leyenda ? ESTILOS_LEYENDA : ESTILOS

  function estadoDe(id) {
    if (id === activa) return 'activa'
    return visitadas.includes(id) ? 'visitada' : 'pendiente'
  }

  return (
    <nav
      aria-label={t.secciones}
      className={`fixed inset-x-0 bottom-0 z-10 border-t bg-sumi-2 pb-[env(safe-area-inset-bottom)] lg:top-19 lg:right-auto lg:w-20 lg:border-t-0 lg:border-r lg:bg-sumi lg:py-4 ${
        leyenda ? 'border-oro' : 'border-linea'
      }`}
    >
      <div className="relative lg:h-full">
        <Linea leyenda={leyenda} />
        {/* Separados lo que se pueda, pero nunca con menos de 44 px cada uno. */}
        <ul className="relative flex h-16 gap-[min(0.25rem,(100vw_-_22rem)/7)] lg:h-full lg:flex-col lg:justify-center lg:gap-0">
          {EN_COLUMNA.map(([id, seccion]) => (
            <li key={id} className="min-w-0 flex-1 lg:max-h-16">
              <Enlace
                id={id}
                seccion={seccion}
                estado={estadoDe(id)}
                exacta={exacta}
                estilos={estilos[estadoDe(id)]}
                {...nombres}
              />
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default ColumnaDragon
