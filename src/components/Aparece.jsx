import * as m from 'motion/react-m'
import { useMovimientoReducido } from '../lib/useMovimientoReducido'

const ETIQUETAS = { div: m.div, li: m.li, ul: m.ul }

const DESPLAZADO = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
}
const FUNDIDO = { initial: { opacity: 0 }, whileInView: { opacity: 1 } }

// Aparece una sola vez, al entrar en pantalla. "espera" son los segundos de
// retraso, para que las tarjetas de una fila entren una tras otra.
// Con movimiento reducido solo se funde, en 150 ms.
// No lo pongas alrededor de algo con layoutId: le corta el viaje.
function Aparece({ como = 'div', espera = 0, ...props }) {
  const reducido = useMovimientoReducido()
  const Etiqueta = ETIQUETAS[como]

  return (
    <Etiqueta
      {...(reducido ? FUNDIDO : DESPLAZADO)}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        reducido
          ? { duration: 0.15 }
          : { duration: 0.4, ease: 'easeOut', delay: espera }
      }
      {...props}
    />
  )
}

export default Aparece
