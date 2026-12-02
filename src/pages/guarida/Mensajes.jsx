import { useRef, useState } from 'react'
import { useOutletContext } from 'react-router'
import Boton from '../../components/Boton'
import EstadoCarga from '../../components/guarida/EstadoCarga'
import PaginaPanel from '../../components/guarida/PaginaPanel'
import { IDIOMA } from '../../data/secciones'
import { momentoLegible } from '../../lib/fechas'
import { actualizar, listarMensajes } from '../../lib/registros'
import { useCarga } from '../../lib/useCarga'

const TEXTOS = {
  es: {
    filtro: 'Mostrar mensajes',
    filtros: { todos: 'Todos', sinLeer: 'Sin leer', leidos: 'Leídos' },
    vacia: 'Todavía no tienes mensajes.',
    vacioFiltro: {
      sinLeer: 'No tienes mensajes sin leer.',
      leidos: 'Todavía no marcaste ningún mensaje como leído.',
    },
    sinLeer: 'Sin leer',
    leido: 'Leído',
    interes: 'Le interesa',
    marcarLeido: 'Marcar como leído',
    marcarSinLeer: 'Marcar como no leído',
    guardando: 'Guardando…',
    listo: (leido) =>
      leido ? 'Mensaje marcado como leído.' : 'Mensaje marcado como no leído.',
    error: 'No pude guardar el cambio. Inténtalo otra vez.',
  },
  en: {
    filtro: 'Show messages',
    filtros: { todos: 'All', sinLeer: 'Unread', leidos: 'Read' },
    vacia: 'You have no messages yet.',
    vacioFiltro: {
      sinLeer: 'You have no unread messages.',
      leidos: 'You have not marked any message as read yet.',
    },
    sinLeer: 'Unread',
    leido: 'Read',
    interes: 'Interested in',
    marcarLeido: 'Mark as read',
    marcarSinLeer: 'Mark as unread',
    guardando: 'Saving…',
    listo: (leido) =>
      leido ? 'Message marked as read.' : 'Message marked as unread.',
    error: 'I could not save the change. Try again.',
  },
}

const FILTROS = {
  todos: () => true,
  sinLeer: (m) => !m.leido,
  leidos: (m) => m.leido,
}

// El correo lo escribe un desconocido: se codifica para que solo pueda ser una dirección.
function enlaceCorreo(correo) {
  return `mailto:${encodeURIComponent(correo).replace('%40', '@')}`
}

function Mensaje({ mensaje, alCambiar }) {
  const t = TEXTOS[IDIOMA]
  const [guardando, setGuardando] = useState(false)
  const [fallo, setFallo] = useState(false)
  const { id, nombre, correo, interes, leido, created_at } = mensaje

  async function cambiarLeido() {
    if (guardando) return
    setGuardando(true)
    setFallo(false)
    const { error } = await actualizar('mensajes', id, { leido: !leido })
    setGuardando(false)
    if (error) setFallo(true)
    else alCambiar(id, !leido)
  }

  const textoBoton = leido ? t.marcarSinLeer : t.marcarLeido

  return (
    <article
      aria-labelledby={`mensaje-${id}`}
      className={`flex flex-col gap-3 rounded-[14px] border bg-sumi-2 p-5 ${
        leido ? 'border-linea' : 'border-oro'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div className="min-w-0">
          <h2
            id={`mensaje-${id}`}
            className="text-lg font-semibold wrap-anywhere"
          >
            {nombre}
          </h2>
          <a
            href={enlaceCorreo(correo)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center wrap-anywhere underline underline-offset-4 hover:text-oro"
          >
            {correo}
          </a>
        </div>
        <span
          className={`rounded-full border px-3 py-0.5 font-titulo text-xs font-bold ${
            leido ? 'border-piedra text-niebla' : 'border-oro text-oro'
          }`}
        >
          {leido ? t.leido : t.sinLeer}
        </span>
      </div>
      <p className="text-sm text-niebla wrap-anywhere">
        <time dateTime={created_at}>{momentoLegible(created_at, IDIOMA)}</time>
        {interes && ` · ${t.interes}: ${interes}`}
      </p>
      <p className="wrap-anywhere whitespace-pre-wrap">{mensaje.mensaje}</p>
      <div className="flex flex-wrap items-center gap-3">
        <Boton
          variante="secundario"
          aria-disabled={guardando}
          aria-describedby={`mensaje-${id}`}
          onClick={cambiarLeido}
        >
          {guardando ? t.guardando : textoBoton}
        </Boton>
        {fallo && (
          <p role="alert" className="border-l-2 border-bermellon pl-2 text-sm">
            {t.error}
          </p>
        )}
      </div>
    </article>
  )
}

function Mensajes({ titulo }) {
  const t = TEXTOS[IDIOMA]
  const { recargarSinLeer } = useOutletContext()
  const { datos, error, cambiar, reintentar } = useCarga(listarMensajes)
  const [filtro, setFiltro] = useState('todos')
  const [aviso, setAviso] = useState('')
  const botonFiltro = useRef(null)

  function alCambiar(id, leido) {
    cambiar((lista) => lista.map((m) => (m.id === id ? { ...m, leido } : m)))
    setAviso(t.listo(leido))
    recargarSinLeer()
    // Con un filtro puesto, el mensaje sale de la lista: el foco va al filtro.
    if (filtro !== 'todos') botonFiltro.current?.focus()
  }

  if (!datos) {
    return (
      <PaginaPanel titulo={titulo}>
        <EstadoCarga error={error} reintentar={reintentar} />
      </PaginaPanel>
    )
  }

  if (datos.length === 0) {
    return (
      <PaginaPanel titulo={titulo}>
        <p className="text-lg">{t.vacia}</p>
      </PaginaPanel>
    )
  }

  const visibles = datos.filter(FILTROS[filtro])

  return (
    <PaginaPanel titulo={titulo}>
      <div role="group" aria-label={t.filtro} className="flex flex-wrap gap-2">
        {Object.entries(t.filtros).map(([clave, nombre]) => (
          <button
            key={clave}
            ref={clave === filtro ? botonFiltro : undefined}
            type="button"
            aria-pressed={clave === filtro}
            onClick={() => {
              setFiltro(clave)
              setAviso('')
            }}
            className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-bold ${
              clave === filtro
                ? 'border-washi bg-washi text-sumi'
                : 'border-piedra hover:border-oro'
            }`}
          >
            {nombre} ({datos.filter(FILTROS[clave]).length})
          </button>
        ))}
      </div>
      <p role="status" className={aviso ? 'font-medium text-oro' : 'sr-only'}>
        {aviso}
      </p>
      {visibles.length === 0 ? (
        <p className="text-lg">{t.vacioFiltro[filtro]}</p>
      ) : (
        <ul className="flex w-full max-w-3xl flex-col gap-4">
          {visibles.map((mensaje) => (
            <li key={mensaje.id}>
              <Mensaje mensaje={mensaje} alCambiar={alCambiar} />
            </li>
          ))}
        </ul>
      )}
    </PaginaPanel>
  )
}

export default Mensajes
