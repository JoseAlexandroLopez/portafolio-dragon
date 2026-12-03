import { Link } from 'react-router'

const BASE =
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border px-6 py-2 font-titulo font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50'

// El borde del secundario usa el color del texto: sirve sobre sumi y sobre washi.
const VARIANTES = {
  primario:
    'border-transparent bg-bermellon text-sumi enabled:hover:bg-oro [a]:hover:bg-oro',
  secundario:
    'border-current enabled:hover:border-bermellon [a]:hover:border-bermellon',
  // Para las tarjetas de papel y bermellón.
  oscuro: 'border-transparent bg-sumi text-washi enabled:hover:text-oro',
  borde: 'border-current enabled:hover:bg-sumi enabled:hover:text-washi',
}

// Con "to" es un enlace interno, con "href" uno externo y sin ellos un botón.
function Boton({ variante = 'primario', to, href, className = '', ...props }) {
  const clases = `${BASE} ${VARIANTES[variante]} ${className}`

  if (to) return <Link to={to} className={clases} {...props} />
  if (href) return <a href={href} className={clases} {...props} />
  return <button type="button" className={clases} {...props} />
}

export default Boton
