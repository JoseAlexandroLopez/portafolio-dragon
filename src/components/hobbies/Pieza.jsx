// Piezas de ajedrez dibujadas. Van en SVG: los símbolos del sistema cambian de
// forma según el equipo.
const TRAZOS = {
  peon: 'M22 8a6 6 0 0 1 4 10.500c4 2 5 5 4.500 8.500H26c0 4 1.500 6.500 4 8.500h-16c2.500-2 4-4.500 4-8.500h-4.500c-.5-3.500.5-6.500 4.500-8.500A6 6 0 0 1 22 8z',
  torre: 'M12 8h5v4h3V8h4v4h3V8h5v9l-4 3v11l3 4H13l3-4V20l-4-3z',
  caballo:
    'M14 36c0-8 4-11 8-15-3 0-5 1-7 4l-5-2c1-7 5-11 10-13l1-4 4 4c7 2 10 9 9 18 0 3 0 5 1 8z',
  rey: 'M20 5h4v4h4v4h-4v4c6-1 11 2 10 8-.6 3-3 6-4 10H14c-1-4-3.400-7-4-10-1-6 4-9 10-8v-4h-4V9h4z',
}

const BASE = 'M11 37h22v4H11z'

const COLORES = {
  rojas: 'fill-bermellon stroke-sumi',
  negras: 'fill-sumi stroke-washi',
}

function Pieza({ tipo, bando }) {
  return (
    <svg
      viewBox="0 0 44 44"
      strokeWidth="1.6"
      strokeLinejoin="round"
      className={`size-full ${COLORES[bando]}`}
    >
      <path d={TRAZOS[tipo]} />
      <path d={BASE} />
    </svg>
  )
}

export default Pieza
