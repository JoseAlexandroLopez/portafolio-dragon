import { Link } from 'react-router'
import { HERO } from '../../data/inicio'
import { SECCIONES } from '../../data/secciones'
import { useIdioma } from '../../lib/useIdioma'
import { useTituloPestana } from '../../lib/useTituloPestana'
import Boton from '../Boton'
import Etiqueta from '../Etiqueta'
import Icono from '../Icono'
import EscenaDragon from './EscenaDragon'

function Botones({ t }) {
  return (
    <div className="flex flex-wrap items-center gap-3.5">
      <Boton to={SECCIONES.proyectos.ruta} className="w-full sm:w-auto">
        {t.expedientes}
        <Icono nombre="siguiente" />
      </Boton>
      <Boton to={SECCIONES.sobreMi.ruta} variante="secundario">
        {t.conoceme}
        <Icono nombre="abajo" />
      </Boton>
      <Link
        to={SECCIONES.contacto.ruta}
        className="inline-flex min-h-11 items-center px-2 font-titulo font-semibold underline underline-offset-6 transition-colors hover:text-oro"
      >
        {t.hablemos}
      </Link>
    </div>
  )
}

function Chips({ t }) {
  return (
    <ul className="flex flex-wrap gap-2.5 text-sm">
      {t.chips.map((chip, i) => (
        <li
          key={chip}
          className="rounded-full border border-linea bg-sumi-2 px-3.5 py-2 leading-snug"
        >
          {i === 0 && (
            <>
              <strong className="text-oro">{t.ahora}</strong>
              {' · '}
            </>
          )}
          {chip}
        </li>
      ))}
    </ul>
  )
}

// En pantallas anchas, la escena va a la derecha; en las demás, entre el texto
// y los botones.
function Hero() {
  const idioma = useIdioma()
  const t = HERO[idioma]
  const { icono, titulo, tituloPestana } = SECCIONES.inicio
  useTituloPestana(tituloPestana[idioma])

  return (
    <section className="flex min-h-[calc(100svh-8.75rem)] flex-col justify-center px-6 py-8 sm:px-16 md:min-h-[calc(100svh-4.75rem)] lg:py-12 lg:pl-48">
      <div className="grid w-full max-w-7xl grid-cols-1 gap-y-8 lg:grid-cols-[1.1fr_1fr] lg:gap-x-10">
        <div className="flex min-w-0 flex-col items-start gap-4 lg:self-end xl:gap-6">
          <Etiqueta icono={icono}>{titulo[idioma]}</Etiqueta>
          <h1 className="text-[clamp(2.25rem,6vw,4rem)] lg:text-[clamp(2.5rem,4.6vw,4rem)] leading-[1.02] font-bold">
            {t.titulo} <span className="text-bermellon">{t.destacado}</span>
          </h1>
          <p className="max-w-150 leading-[1.6] sm:text-lg xl:text-xl">
            {t.parrafo}
          </p>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <EscenaDragon />
        </div>
        <div className="flex min-w-0 flex-col gap-8">
          <Botones t={t} />
          <Chips t={t} />
        </div>
      </div>
    </section>
  )
}

export default Hero
