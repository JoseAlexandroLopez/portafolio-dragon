import { AREAS } from '../data/proyectos'
import { enIdioma } from '../lib/enIdioma'

const TEXTOS = {
  es: {
    titulo: '[título]',
    nivel: (n) => `Nivel ${n} de 5`,
    herramientas: 'Herramientas',
    proyecto: 'Lo apliqué en',
  },
  en: {
    titulo: '[title]',
    nivel: (n) => `Level ${n} of 5`,
    herramientas: 'Tools',
    proyecto: 'I applied it in',
  },
}

const ROTULO = 'mt-5 mb-2 text-xs font-bold tracking-[0.2em] text-niebla uppercase'

// Detalle de una llama del sol de técnicas. "proyecto" es el nombre del proyecto relacionado.
function TarjetaHabilidad({ habilidad, idioma, proyecto }) {
  const t = TEXTOS[idioma]
  const { area, herramientas, profundidad } = habilidad

  return (
    <article className="w-full rounded-[14px] border border-linea bg-sumi p-5 font-titulo">
      <p className="text-xs font-bold tracking-[0.2em] text-oro uppercase">
        {AREAS[area]?.[idioma]}
      </p>
      <h3 className="mt-2 text-2xl leading-tight font-bold wrap-anywhere">
        {enIdioma(habilidad, 'titulo', idioma) || t.titulo}
      </h3>
      {profundidad && (
        <p className="mt-1 text-sm text-niebla">{t.nivel(profundidad)}</p>
      )}
      <p className="mt-3 font-texto wrap-anywhere">
        {enIdioma(habilidad, 'descripcion', idioma)}
      </p>
      {herramientas.length > 0 && (
        <>
          <p className={ROTULO}>{t.herramientas}</p>
          <ul className="flex flex-wrap gap-2">
            {herramientas.map((herramienta) => (
              <li
                key={herramienta}
                className="rounded-lg border border-linea px-3 py-1.5 text-sm font-semibold wrap-anywhere"
              >
                {herramienta}
              </li>
            ))}
          </ul>
        </>
      )}
      {proyecto && (
        <>
          <p className={ROTULO}>{t.proyecto}</p>
          <p className="rounded-[10px] border border-bermellon px-4 py-3 font-bold wrap-anywhere">
            {proyecto}
          </p>
        </>
      )}
    </article>
  )
}

export default TarjetaHabilidad
