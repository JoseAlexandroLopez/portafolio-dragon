const COLORES = {
  bermellon: 'bg-bermellon-osc',
  sumi: 'bg-sumi',
}

// Sello cuadrado con las siglas. El tamaño y el giro van en className.
// La letra se achica sola cuando hay más siglas.
function Sello({ siglas, color = 'bermellon', className = '' }) {
  const texto = siglas || '—'

  return (
    <span
      aria-hidden="true"
      className={`@container flex aspect-square shrink-0 items-center justify-center overflow-hidden rounded-[11%] ${COLORES[color]} ${className}`}
    >
      <span
        style={{ '--letras': texto.length }}
        className="flex size-[94%] items-center justify-center rounded-[8%] border-[3px] border-washi-2 font-titulo text-[min(34cqi,calc(90cqi/var(--letras)))] leading-none font-bold tracking-[0.04em] text-washi-2 uppercase"
      >
        {texto}
      </span>
    </span>
  )
}

export default Sello
