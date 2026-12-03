// Renglón de la carta: nombre arriba, línea para escribir y error abajo.
// Con "filas" es una caja de varias líneas.
function CampoCarta({ id, etiqueta, error, filas, ...props }) {
  const Caja = filas ? 'textarea' : 'input'

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-titulo text-[0.8125rem] font-bold tracking-[0.16em] text-piedra uppercase"
      >
        {etiqueta}
      </label>
      <Caja
        id={id}
        rows={filas}
        aria-required="true"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`min-h-12 w-full scroll-mt-32 scroll-mb-24 rounded-t-md border-b-2 border-sumi bg-transparent px-1 py-2.5 text-[1.0625rem] placeholder:text-piedra aria-invalid:border-bermellon-osc ${
          filas ? 'resize-y' : ''
        }`}
        {...props}
      />
      {error && (
        <p
          id={`${id}-error`}
          className="border-l-2 border-bermellon-osc pl-2 text-sm font-bold text-bermellon-osc"
        >
          {error}
        </p>
      )}
    </div>
  )
}

export default CampoCarta
