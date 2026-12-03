import { useIdioma } from '../lib/useIdioma'
import { TOTAL_SECRETOS } from '../lib/useSecretos'

const TEXTOS = {
  es: (numero) => `secreto ${numero} de ${TOTAL_SECRETOS}`,
  en: (numero) => `secret ${numero} of ${TOTAL_SECRETOS}`,
}

// Aviso de un secreto encontrado. Va dentro de una zona aria-live="polite".
function AvisoSecreto({ frase, numero }) {
  return (
    <p className="rounded-lg bg-oro px-3.5 py-2.5 font-titulo text-[0.8125rem] leading-tight font-bold text-sumi motion-safe:animate-aparecer">
      {frase} · {TEXTOS[useIdioma()](numero)}
    </p>
  )
}

export default AvisoSecreto
