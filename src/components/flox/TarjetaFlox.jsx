import franja from '../../assets/flox-franja.svg'
import logo from '../../assets/flox-logo-blanco.svg'
import { ENLACES_FLOX, MARCA_FLOX } from '../../data/flox'
import { useIdioma } from '../../lib/useIdioma'

const { fondo, lema, paleta } = MARCA_FLOX
const DIRECCION = ENLACES_FLOX.web.replace(/^https:\/\/|\/$/g, '')

const NUEVA = {
  es: '(se abre en otra pestaña)',
  en: '(opens in a new tab)',
}

// Tarjeta con la marca de FLOX: logo, paleta y dirección de su web.
function TarjetaFlox() {
  const idioma = useIdioma()
  const t = MARCA_FLOX[idioma]

  return (
    <div
      style={{ backgroundColor: fondo }}
      className="w-full max-w-xl min-w-0 overflow-hidden rounded-[20px] xl:justify-self-center"
    >
      <div className="flex flex-col items-center gap-3 px-6 pt-10 pb-8">
        <img
          src={logo}
          alt={t.logo}
          width="90"
          height="110"
          className="h-auto w-44"
        />
        <p
          style={{ color: lema }}
          className="text-center font-titulo text-sm font-bold tracking-[0.2em] uppercase"
        >
          {t.lema}
        </p>
      </div>

      <div
        aria-hidden="true"
        style={{ backgroundImage: `url("${franja}")` }}
        className="h-4 bg-size-[auto_100%] bg-bottom bg-repeat-x"
      />

      <div className="px-6 py-6">
        <p className="sr-only">{t.paleta}</p>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3.5 min-[30rem]:grid-cols-3">
          {paleta.map(({ hex, nombre }) => (
            <li key={hex} className="flex min-w-0 items-center gap-2.5">
              <span
                aria-hidden="true"
                style={{ backgroundColor: hex }}
                className="size-9 shrink-0 rounded-lg border border-washi/50"
              />
              <span className="min-w-0 text-sm leading-tight">
                <span className="block font-bold">{nombre[idioma]}</span>
                {hex}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <a
        href={ENLACES_FLOX.web}
        target="_blank"
        rel="noreferrer"
        className="flex min-h-12 items-center justify-between gap-3 bg-sumi-2 px-5 py-3 font-titulo text-sm font-bold -outline-offset-4! transition-colors hover:text-oro"
      >
        <span className="min-w-0 wrap-anywhere">{DIRECCION}</span>
        <span aria-hidden="true">↗</span>
        <span className="sr-only">{NUEVA[idioma]}</span>
      </a>
    </div>
  )
}

export default TarjetaFlox
