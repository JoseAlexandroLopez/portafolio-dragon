import Icono from './Icono'

// Sobre papel (washi) el oro no se lee bien: ahí va en bermellón oscuro.
function Etiqueta({ icono, papel = false, children }) {
  return (
    <p
      className={`flex items-center gap-3 font-titulo text-sm font-semibold tracking-[0.2em] uppercase ${
        papel ? 'text-bermellon-osc' : 'text-oro'
      }`}
    >
      <Icono nombre={icono} />
      {children}
    </p>
  )
}

export default Etiqueta
