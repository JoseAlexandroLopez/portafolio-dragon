import EnlaceExterno from '../EnlaceExterno'

const TEXTOS = {
  es: { demo: 'Ver demo', codigo: 'Ver código' },
  en: { demo: 'View demo', codigo: 'View code' },
}

// Enlaces a la demo y al código. Solo aparecen los que existen.
function EnlacesExpediente({ proyecto, idioma, variante = 'primario' }) {
  const t = TEXTOS[idioma]
  const { demo_url: demo, repo_url: repo } = proyecto

  return (
    <>
      {demo && (
        <EnlaceExterno href={demo} variante={variante}>
          {t.demo}
        </EnlaceExterno>
      )}
      {repo && (
        <EnlaceExterno href={repo} variante="secundario">
          {t.codigo}
        </EnlaceExterno>
      )}
    </>
  )
}

export default EnlacesExpediente
