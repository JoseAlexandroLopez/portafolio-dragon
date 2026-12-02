import { domMax, LazyMotion, MotionConfig } from 'motion/react'

// Envuelve lo que usa Motion (los componentes <m.div>).
// reducedMotion="user": quien pide menos movimiento no ve desplazamientos.
function Movimiento({ children }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}

export default Movimiento
