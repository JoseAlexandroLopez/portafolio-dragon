import { lazy, Suspense } from 'react'
import Esqueleto from '../components/estados/Esqueleto'
import PaginaSeccion from '../components/PaginaSeccion'
import { CONTACTO } from '../data/contacto'
import { useIdioma } from '../lib/useIdioma'

// Se descargan aparte: traen Supabase y zod, que pesan.
const Enlaces = lazy(() => import('../components/contacto/Enlaces'))
const Carta = lazy(() => import('../components/contacto/Carta'))

function Contacto() {
  const t = CONTACTO[useIdioma()]

  const carta = (
    <Suspense fallback={<Esqueleto seccion="carta" />}>
      <Carta />
    </Suspense>
  )

  return (
    <PaginaSeccion id="contacto" chico lado={carta}>
      <p className="max-w-xl text-lg">{t.intro}</p>
      <Suspense fallback={<Esqueleto seccion="ajustes" />}>
        <Enlaces />
      </Suspense>
    </PaginaSeccion>
  )
}

export default Contacto
