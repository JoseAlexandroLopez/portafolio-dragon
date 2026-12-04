// Franja del alto de la pantalla, con los márgenes de todas las secciones.
// El margen izquierdo deja sitio a los nombres de la columna del dragón.
function Marco({ id, papel = false, children }) {
  return (
    <section
      id={id}
      tabIndex={id ? -1 : undefined}
      className={`flex min-h-[calc(100svh-8.75rem)] flex-1 scroll-mt-19 flex-col items-start justify-center gap-6 px-6 py-16 outline-none! sm:px-16 lg:min-h-[calc(100svh-4.75rem)] lg:pl-48 ${
        papel ? 'papel' : ''
      }`}
    >
      {children}
    </section>
  )
}

export default Marco
