import { TEXTOS } from '../../i18n/textos'

// El dragón que camina por el sendero. Camino lo lleva a cada punto.
function Dragon({ ref, idioma }) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 will-change-transform"
    >
      <span className="absolute flex size-14 -translate-1/2 items-center justify-center rounded-full border-2 border-oro bg-sumi">
        <img
          src="/marca/isotipo-reducido-oscuro.svg"
          alt=""
          width="421"
          height="473"
          className="h-auto w-8"
        />
      </span>
      <span className="absolute top-12 -translate-x-1/2 rounded-md bg-oro px-2.5 py-1.5 font-titulo text-xs leading-none font-bold tracking-[0.12em] whitespace-nowrap text-sumi uppercase">
        {TEXTOS[idioma].trayectoria.aqui}
      </span>
    </div>
  )
}

export default Dragon
