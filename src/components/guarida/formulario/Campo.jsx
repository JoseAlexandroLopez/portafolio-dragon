// Nombre arriba, caja en medio, ayuda y error abajo.
// Con "grupo" el nombre es un <legend>: sirve para opciones e imágenes.
function Campo({ id, etiqueta, ayuda, error, obligatorio, grupo, children }) {
  const Contenedor = grupo ? 'fieldset' : 'div'
  const Nombre = grupo ? 'legend' : 'label'

  return (
    <Contenedor className="flex min-w-0 flex-col gap-1.5">
      <Nombre
        htmlFor={grupo ? undefined : id}
        className={`text-sm font-bold text-niebla ${grupo ? 'mb-2' : ''}`}
      >
        {etiqueta}
        {obligatorio && ' *'}
      </Nombre>
      {children}
      {ayuda && (
        <p id={`${id}-ayuda`} className="text-sm text-niebla">
          {ayuda}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          className="border-l-2 border-bermellon pl-2 text-sm font-medium"
        >
          {error}
        </p>
      )}
    </Contenedor>
  )
}

export default Campo
