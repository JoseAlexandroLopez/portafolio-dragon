import { ICONOS } from '../data/iconos'

// Decorativo: el texto que lo acompaña ya dice lo mismo.
function Icono({ nombre, tamano = 18, className = '' }) {
  return (
    <svg
      className={`shrink-0 ${className}`}
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONOS[nombre] }}
    />
  )
}

export default Icono
