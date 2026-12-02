import { useEffect } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import { aSlug } from '../../../lib/texto'
import CampoTexto from './CampoTexto'
import { useFormularioPanel } from './contexto'

// Al crear, se llena solo a partir de otro campo hasta que lo escribas a mano.
function CampoSlug({ nombre = 'slug', desde = 'titulo_es', ...props }) {
  const { esNuevo } = useFormularioPanel()
  const { control, setValue, formState } = useFormContext()
  const origen = useWatch({ control, name: desde })
  const automatico = esNuevo && !formState.dirtyFields[nombre]

  useEffect(() => {
    if (automatico) setValue(nombre, aSlug(origen))
  }, [automatico, nombre, origen, setValue])

  return <CampoTexto nombre={nombre} obligatorio {...props} />
}

export default CampoSlug
