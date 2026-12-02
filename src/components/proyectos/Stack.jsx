// Tecnologías de un proyecto. Va sobre fondo sumi.
function Stack({ stack }) {
  return (
    <ul className="flex flex-wrap gap-1.5 font-titulo">
      {stack.map((tecnologia) => (
        <li
          key={tecnologia}
          className="rounded-md border border-linea bg-sumi-2 px-2.5 py-1 text-[0.8125rem] font-semibold wrap-anywhere"
        >
          {tecnologia}
        </li>
      ))}
    </ul>
  )
}

export default Stack
