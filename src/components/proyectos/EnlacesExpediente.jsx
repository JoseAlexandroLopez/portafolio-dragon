import Boton from '../Boton'

const TEXTOS = {
  es: { demo: 'Ver demo', codigo: 'Ver código', nueva: '(se abre en otra pestaña)' },
  en: { demo: 'View demo', codigo: 'View code', nueva: '(opens in a new tab)' },
}

function Externo({ href, variante, children, nueva }) {
  return (
    <Boton href={href} variante={variante} target="_blank" rel="noreferrer">
      {children} <span aria-hidden="true">↗</span>
      <span className="sr-only">{nueva}</span>
    </Boton>
  )
}

// Enlaces a la demo y al código. Solo aparecen los que existen.
function EnlacesExpediente({ proyecto, idioma, variante = 'primario' }) {
  const t = TEXTOS[idioma]
  const { demo_url: demo, repo_url: repo } = proyecto

  return (
    <>
      {demo && (
        <Externo href={demo} variante={variante} nueva={t.nueva}>
          {t.demo}
        </Externo>
      )}
      {repo && (
        <Externo href={repo} variante="secundario" nueva={t.nueva}>
          {t.codigo}
        </Externo>
      )}
    </>
  )
}

export default EnlacesExpediente
