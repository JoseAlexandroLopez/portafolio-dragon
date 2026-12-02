import * as m from 'motion/react-m'
import { enIdioma } from '../../lib/enIdioma'
import { urlArchivo } from '../../lib/urlArchivo'
import { useIdioma } from '../../lib/useIdioma'
import ImagenRayas from '../ImagenRayas'
import Movimiento from '../Movimiento'
import EnlacesExpediente from './EnlacesExpediente'
import FichaExpediente from './FichaExpediente'
import Stack from './Stack'

const TEXTOS = {
  es: {
    portada: '[portada]',
    problema: 'Problema',
    solucion: 'Solución',
    resultado: 'Resultado',
    stack: 'Stack',
    galeria: 'Galería',
    imagen: (titulo, n, total) => `${titulo}, imagen ${n} de ${total}`,
    ampliar: (texto) => `Ver en grande: ${texto} (se abre en otra pestaña)`,
  },
  en: {
    portada: '[cover]',
    problema: 'Problem',
    solucion: 'Solution',
    resultado: 'Result',
    stack: 'Stack',
    galeria: 'Gallery',
    imagen: (titulo, n, total) => `${titulo}, image ${n} of ${total}`,
    ampliar: (texto) => `View full size: ${texto} (opens in a new tab)`,
  },
}

const RESORTE = { type: 'spring', stiffness: 260, damping: 30 }

function Parte({ titulo, children }) {
  return (
    <section>
      <h2 className="mb-2 text-xs font-bold tracking-[0.24em] text-oro uppercase">
        {titulo}
      </h2>
      {children}
    </section>
  )
}

// Dos columnas si el espacio alcanza. Lo que no se llenó en el panel no sale.
function Partes({ proyecto, idioma }) {
  const t = TEXTOS[idioma]
  const { stack } = proyecto

  return (
    <div className="grid min-w-0 flex-[999_1_22rem] content-start gap-x-7 gap-y-6 sm:grid-cols-2">
      {['problema', 'solucion', 'resultado'].map((campo) => {
        const texto = enIdioma(proyecto, campo, idioma)
        return (
          texto && (
            <Parte key={campo} titulo={t[campo]}>
              <p className="wrap-anywhere whitespace-pre-line">{texto}</p>
            </Parte>
          )
        )
      })}
      {stack.length > 0 && (
        <Parte titulo={t.stack}>
          <Stack stack={stack} />
        </Parte>
      )}
    </div>
  )
}

// Cada imagen abre su versión grande en otra pestaña.
function Galeria({ rutas, titulo, idioma }) {
  const t = TEXTOS[idioma]

  return (
    <section className="w-full">
      <h2 className="text-[1.75rem] font-bold">{t.galeria}</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rutas.map((ruta, i) => {
          const url = urlArchivo('portadas', ruta)
          const texto = t.imagen(titulo, i + 1, rutas.length)
          return (
            <li key={ruta}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={t.ampliar(texto)}
                className="block rounded-xl"
              >
                <ImagenRayas
                  src={url}
                  alt={texto}
                  texto={`[${i + 1}]`}
                  className="aspect-16/10 rounded-xl"
                />
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

// Expediente completo de un proyecto.
function DetalleExpediente({ proyecto }) {
  const idioma = useIdioma()
  const titulo = enIdioma(proyecto, 'titulo', idioma)
  const resumen = enIdioma(proyecto, 'resumen', idioma)
  const { slug, portada_path: portada, galeria } = proyecto

  return (
    <Movimiento>
      <div className="flex w-full max-w-7xl flex-col items-start gap-8">
        <FichaExpediente proyecto={proyecto} idioma={idioma} />
        {resumen && <p className="max-w-3xl text-lg wrap-anywhere">{resumen}</p>}
        <article className="flex w-full flex-wrap gap-8 rounded-[20px] bg-sumi p-6 text-washi [--foco:var(--color-oro)] sm:gap-10 sm:p-10">
          <div className="flex min-w-0 flex-[1_1_20rem] flex-col gap-4">
            <m.div
              layoutId={`portada-${slug}`}
              transition={RESORTE}
              className="aspect-16/10"
            >
              <ImagenRayas
                src={urlArchivo('portadas', portada)}
                alt=""
                texto={TEXTOS[idioma].portada}
                className="size-full rounded-xl"
              />
            </m.div>
            <div className="flex flex-wrap gap-2.5 empty:hidden">
              <EnlacesExpediente proyecto={proyecto} idioma={idioma} />
            </div>
          </div>
          <Partes proyecto={proyecto} idioma={idioma} />
        </article>
        {galeria.length > 0 && (
          <Galeria rutas={galeria} titulo={titulo} idioma={idioma} />
        )}
      </div>
    </Movimiento>
  )
}

export default DetalleExpediente
