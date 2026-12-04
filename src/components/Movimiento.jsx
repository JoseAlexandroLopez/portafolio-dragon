import { domMax, LazyMotion, MotionConfig } from 'motion/react'

// Motion completo, para lo que se arrastra o viaja (layoutId). El resto de la web
// usa el básico, que está en Layout.
// reducedMotion="user": quien pide menos movimiento no ve desplazamientos.
function Movimiento({ children }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}

export default Movimiento
