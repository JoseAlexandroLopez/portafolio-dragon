import { useState } from 'react'
import { NavLink } from 'react-router'
import { RUTAS_GUARIDA, SECCIONES_PANEL } from '../../data/guarida'
import { IDIOMA } from '../../data/idiomaPanel'
import { SECCIONES } from '../../data/secciones'
import Boton from '../Boton'
import Icono from '../Icono'
import BotonSalir from './BotonSalir'

const TEXTOS = {
  es: {
    titulo: 'La guarida',
    subtitulo: 'Panel de Alexandro',
    menu: 'Menú',
    nav: 'Secciones del panel',
    sinLeer: 'sin leer',
    sitio: 'Ver el sitio',
    pestana: '(se abre en otra pestaña)',
  },
  en: {
    titulo: 'The lair',
    subtitulo: "Alexandro's panel",
    menu: 'Menu',
    nav: 'Panel sections',
    sinLeer: 'unread',
    sitio: 'View site',
    pestana: '(opens in a new tab)',
  },
}

function Enlace({ seccion, sinLeer, alNavegar }) {
  const { ruta, icono, nombre } = seccion

  return (
    <NavLink
      to={ruta}
      end={ruta === RUTAS_GUARIDA.panel}
      onClick={alNavegar}
      className={({ isActive }) =>
        `flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 transition-colors ${
          isActive ? 'bg-bermellon text-sumi' : 'hover:text-oro'
        }`
      }
    >
      <Icono nombre={icono} tamano={20} />
      {nombre[IDIOMA]}
      {ruta === RUTAS_GUARIDA.mensajes && sinLeer > 0 && (
        <span className="ml-auto rounded-full bg-oro px-2 text-xs leading-5 font-bold text-sumi">
          {sinLeer} <span className="sr-only">{TEXTOS[IDIOMA].sinLeer}</span>
        </span>
      )}
    </NavLink>
  )
}

// Columna fija a la izquierda. Por debajo de 1024 px se pliega con el botón "Menú".
function BarraLateral({ sinLeer }) {
  const t = TEXTOS[IDIOMA]
  const [abierto, setAbierto] = useState(false)

  return (
    <aside
      aria-label={t.titulo}
      className="flex flex-col gap-6 border-linea bg-sumi px-4 py-4 max-lg:border-b lg:sticky lg:top-0 lg:h-svh lg:w-70 lg:shrink-0 lg:overflow-y-auto lg:border-r lg:py-7"
    >
      <div className="flex items-center gap-3 px-2">
        <img
          src="/marca/isotipo-oscuro.svg"
          alt=""
          width="42"
          height="42"
          className="size-10.5 object-contain"
        />
        <div className="font-titulo leading-snug">
          <p className="text-lg font-bold">{t.titulo}</p>
          <p className="text-xs text-niebla">{t.subtitulo}</p>
        </div>
        <Boton
          variante="secundario"
          aria-expanded={abierto}
          aria-controls="menu-panel"
          onClick={() => setAbierto(!abierto)}
          className="ml-auto px-4 lg:hidden"
        >
          {t.menu}
        </Boton>
      </div>

      <div
        id="menu-panel"
        className={`flex-1 flex-col gap-6 lg:flex ${abierto ? 'flex' : 'hidden'}`}
      >
        <nav aria-label={t.nav}>
          <ul className="flex flex-col gap-1 font-titulo text-[15px] font-semibold">
            {SECCIONES_PANEL.map((seccion) => (
              <li key={seccion.ruta}>
                <Enlace
                  seccion={seccion}
                  sinLeer={sinLeer}
                  alNavegar={() => setAbierto(false)}
                />
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto flex flex-col gap-3">
          <Boton
            variante="secundario"
            href={SECCIONES.inicio.ruta}
            target="_blank"
            rel="noreferrer"
          >
            {t.sitio} <span aria-hidden="true">↗</span>
            <span className="sr-only">{t.pestana}</span>
          </Boton>
          <BotonSalir />
        </div>
      </div>
    </aside>
  )
}

export default BarraLateral
