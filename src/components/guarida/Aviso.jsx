const BORDES = { exito: 'border-oro', error: 'border-bermellon' }

// Caja de mensaje. Los lectores de pantalla anuncian los errores al aparecer.
function Aviso({ tipo, titulo, children, ...props }) {
  return (
    <div
      role={tipo === 'error' ? 'alert' : undefined}
      className={`w-full rounded-xl border bg-sumi-2 p-5 ${BORDES[tipo]}`}
      {...props}
    >
      <p className="font-titulo text-lg font-semibold">{titulo}</p>
      <p className="mt-1 wrap-anywhere">{children}</p>
    </div>
  )
}

export default Aviso
