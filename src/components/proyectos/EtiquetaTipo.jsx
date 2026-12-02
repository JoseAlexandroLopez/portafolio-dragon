import { TIPOS } from '../../data/proyectos'

// Cada una lleva su propio fondo: se lee igual sobre sumi, washi o una foto.
const ESTILOS = {
  real: 'border-oro bg-oro text-sumi',
  demo: 'border-dashed border-oro bg-sumi text-oro',
  universidad: 'border-washi bg-sumi text-washi',
}

// Dice si el proyecto es Real, Demo o de Universidad.
function EtiquetaTipo({ tipo, idioma, className = '' }) {
  if (!TIPOS[tipo]) return null

  return (
    <span
      className={`rounded-full border-2 px-3 py-1 font-titulo text-[0.8125rem] leading-snug font-bold ${ESTILOS[tipo]} ${className}`}
    >
      {TIPOS[tipo][idioma]}
    </span>
  )
}

export default EtiquetaTipo
