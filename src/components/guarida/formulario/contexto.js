import { createContext, useContext } from 'react'

// Lo que comparten los campos de un formulario del panel:
// idioma, setIdioma: pestaña activa.
// esNuevo: true al crear.
// carpeta: dónde se suben las imágenes ({bucket}/{tabla}/{id}).
// sigueAbierto(): false si la persona ya salió del formulario.
// registrarSubida(ruta): anota un archivo nuevo. cambiarSubidas(n): suma o resta subidas en curso.
export const ContextoFormulario = createContext(null)

export function useFormularioPanel() {
  return useContext(ContextoFormulario)
}
