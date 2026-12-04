import { useEffect } from 'react'
import { Link } from 'react-router'
import { IDIOMA } from '../../data/idiomaPanel'
import { SECCIONES } from '../../data/secciones'
import Etiqueta from '../Etiqueta'

const TEXTOS = {
  es: { etiqueta: 'La guarida', inicio: 'Alexandro López, ir al inicio' },
  en: { etiqueta: 'The lair', inicio: 'Alexandro López, go to home' },
}

// Pantalla base del panel privado. No lleva la columna del dragón: no es parte del recorrido.
function MarcoGuarida({ titulo, children }) {
  const t = TEXTOS[IDIOMA]

  useEffect(() => {
    document.title = `${titulo} · ${t.etiqueta}`
  }, [titulo, t.etiqueta])

  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex h-19 items-center border-b border-linea px-4 sm:px-6">
        <Link to={SECCIONES.inicio.ruta} className="shrink-0">
          <img
            src="/marca/imagotipo-horizontal-oscuro.svg"
            alt={t.inicio}
            width="160"
            height="60"
            className="h-auto w-40"
          />
        </Link>
      </header>
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-start justify-center gap-6 px-6 py-16">
        <Etiqueta icono="ojo">{t.etiqueta}</Etiqueta>
        <h1 className="text-[clamp(2.25rem,8vw,3.5rem)] leading-tight font-bold">
          {titulo}
        </h1>
        {children}
      </main>
    </div>
  )
}

export default MarcoGuarida
