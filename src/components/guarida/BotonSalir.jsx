import { useState } from 'react'
import { IDIOMA } from '../../data/idiomaPanel'
import { supabase } from '../../lib/supabase'
import Boton from '../Boton'
import Aviso from './Aviso'

const TEXTOS = {
  es: {
    boton: 'Cerrar sesión',
    errorTitulo: 'No pude cerrar tu sesión',
    error: 'Revisa tu conexión e inténtalo otra vez.',
  },
  en: {
    boton: 'Sign out',
    errorTitulo: 'I could not sign you out',
    error: 'Check your connection and try again.',
  },
}

function BotonSalir() {
  const t = TEXTOS[IDIOMA]
  const [fallo, setFallo] = useState(false)

  async function salir() {
    setFallo(false)
    const { error } = await supabase.auth.signOut()
    if (error) setFallo(true)
  }

  return (
    <>
      <Boton variante="secundario" onClick={salir}>
        {t.boton}
      </Boton>
      {fallo && (
        <Aviso tipo="error" titulo={t.errorTitulo}>
          {t.error}
        </Aviso>
      )}
    </>
  )
}

export default BotonSalir
