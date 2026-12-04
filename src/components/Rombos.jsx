import { TOTAL_SECRETOS } from '../data/secretos'
import { useSecretos } from '../lib/useSecretos'

const NUMEROS = Array.from({ length: TOTAL_SECRETOS }, (_, i) => i + 1)

// Un rombo por secreto, relleno si ya se encontró. Va junto a un texto que lo dice.
function Rombos() {
  const hallados = useSecretos()

  return (
    <span aria-hidden="true" className="flex items-center gap-1.5">
      {NUMEROS.map((numero) => (
        <span
          key={numero}
          className={`size-2 rotate-45 border border-current ${
            hallados.includes(numero) ? 'bg-current' : ''
          }`}
        />
      ))}
    </span>
  )
}

export default Rombos
