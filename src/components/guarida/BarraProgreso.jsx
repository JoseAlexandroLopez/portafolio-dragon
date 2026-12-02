function BarraProgreso({ etiqueta, valor }) {
  return (
    <div
      role="progressbar"
      aria-label={etiqueta}
      aria-valuenow={valor}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2 w-full overflow-hidden rounded-full bg-sumi-3"
    >
      <div
        className="h-full bg-oro transition-[width]"
        style={{ width: `${valor}%` }}
      />
    </div>
  )
}

export default BarraProgreso
