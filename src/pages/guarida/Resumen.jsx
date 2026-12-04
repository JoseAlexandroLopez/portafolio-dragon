import { useEffect, useState } from 'react'
import { Link, useOutletContext } from 'react-router'
import Boton from '../../components/Boton'
import Aviso from '../../components/guarida/Aviso'
import PaginaPanel from '../../components/guarida/PaginaPanel'
import Icono from '../../components/Icono'
import { RUTAS_GUARIDA, SECCIONES_PANEL } from '../../data/guarida'
import { IDIOMA } from '../../data/idiomaPanel'
import { contarFilas } from '../../lib/conteos'

const TEXTOS = {
  es: {
    cargando: 'Contando registros…',
    sinLeer: (n) =>
      n === 0
        ? 'No tienes mensajes sin leer'
        : n === 1
          ? '1 mensaje sin leer'
          : `${n} mensajes sin leer`,
    tablas: 'Registros por sección',
    registros: (n) => (n === 1 ? 'registro' : 'registros'),
    sinDato: 'sin dato',
    errorTitulo: 'No pude contar todo',
    error: 'Revisa tu conexión e inténtalo otra vez.',
    reintentar: 'Reintentar',
  },
  en: {
    cargando: 'Counting records…',
    sinLeer: (n) =>
      n === 0
        ? 'You have no unread messages'
        : n === 1
          ? '1 unread message'
          : `${n} unread messages`,
    tablas: 'Records by section',
    registros: (n) => (n === 1 ? 'record' : 'records'),
    sinDato: 'no data',
    errorTitulo: 'I could not count everything',
    error: 'Check your connection and try again.',
    reintentar: 'Try again',
  },
}

const CON_TABLA = SECCIONES_PANEL.filter((seccion) => seccion.tabla)

// { proyectos: 3, videos: null... }. Un null significa que esa tabla falló.
async function contarTablas() {
  const pares = await Promise.all(
    CON_TABLA.map(async ({ tabla }) => [tabla, await contarFilas(tabla)]),
  )
  return Object.fromEntries(pares)
}

const TARJETA =
  'rounded-[14px] border border-linea bg-sumi-2 transition-colors hover:border-bermellon'

function TarjetaTabla({ seccion, cantidad }) {
  const t = TEXTOS[IDIOMA]

  return (
    <Link
      to={seccion.ruta}
      className={`flex h-full flex-col gap-3 p-5 ${TARJETA}`}
    >
      <span className="flex items-center gap-3 font-titulo font-semibold">
        <Icono nombre={seccion.icono} tamano={20} className="text-oro" />
        {seccion.nombre[IDIOMA]}
      </span>
      <span className="text-niebla">
        <span className="font-titulo text-[2rem] leading-none font-bold text-washi">
          {cantidad ?? '—'}
        </span>{' '}
        {cantidad === null ? t.sinDato : t.registros(cantidad)}
      </span>
    </Link>
  )
}

function Resumen({ titulo }) {
  const t = TEXTOS[IDIOMA]
  const { sinLeer, recargarSinLeer } = useOutletContext()
  const [conteos, setConteos] = useState(null)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let vigente = true
    contarTablas().then((resultado) => {
      if (vigente) setConteos(resultado)
    })
    return () => {
      vigente = false
    }
  }, [intento])

  function reintentar() {
    setConteos(null)
    setIntento((n) => n + 1)
    recargarSinLeer()
  }

  if (conteos === null || sinLeer === undefined) {
    return (
      <PaginaPanel titulo={titulo}>
        <p role="status" className="text-lg text-niebla">
          {t.cargando}
        </p>
      </PaginaPanel>
    )
  }

  const hayFallos =
    sinLeer === null || Object.values(conteos).some((n) => n === null)

  return (
    <PaginaPanel titulo={titulo}>
      {hayFallos && (
        <>
          <Aviso tipo="error" titulo={t.errorTitulo}>
            {t.error}
          </Aviso>
          <Boton onClick={reintentar}>{t.reintentar}</Boton>
        </>
      )}
      {sinLeer !== null && (
        <Link
          to={RUTAS_GUARIDA.mensajes}
          className={`flex min-h-11 items-center gap-3 px-5 py-4 font-titulo text-lg font-semibold ${TARJETA} ${
            sinLeer > 0 ? 'border-oro text-oro' : ''
          }`}
        >
          <Icono nombre="carta" tamano={20} />
          {t.sinLeer(sinLeer)}
        </Link>
      )}
      <section aria-labelledby="titulo-tablas" className="w-full">
        <h2 id="titulo-tablas" className="text-xl font-bold">
          {t.tablas}
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {CON_TABLA.map((seccion) => (
            <li key={seccion.tabla}>
              <TarjetaTabla
                seccion={seccion}
                cantidad={conteos[seccion.tabla]}
              />
            </li>
          ))}
        </ul>
      </section>
    </PaginaPanel>
  )
}

export default Resumen
