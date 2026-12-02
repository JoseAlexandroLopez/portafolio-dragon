import { z } from 'zod'
import CampoTexto from '../../../components/guarida/formulario/CampoTexto'
import Interruptor from '../../../components/guarida/formulario/Interruptor'
import { REDES } from '../../../data/opciones'
import { IDIOMA } from '../../../data/secciones'
import { url } from '../../../lib/esquemas'

const TEXTOS = {
  es: {
    disponible: 'Disponible para trabajar',
    redes: 'Enlaces a redes',
    redesAyuda: 'Los que dejes vacíos no aparecerán en el sitio.',
  },
  en: {
    disponible: 'Available for work',
    redes: 'Social links',
    redesAyuda: 'The empty ones will not appear on the site.',
  },
}
const t = TEXTOS[IDIOMA]

// La base de datos guarda las redes juntas: { github: 'https://...' }.
// El formulario tiene una caja por red: red_github, red_linkedin...
const CAJAS = Object.keys(REDES).map((red) => [red, `red_${red}`])

const esquema = z.object({
  disponible: z.boolean(),
  ...Object.fromEntries(CAJAS.map(([, caja]) => [caja, url()])),
})

const vacio = {
  disponible: true,
  ...Object.fromEntries(CAJAS.map(([, caja]) => [caja, ''])),
}

function campos() {
  return (
    <>
      <Interruptor nombre="disponible" etiqueta={t.disponible} />
      <fieldset className="flex min-w-0 flex-col gap-4.5">
        <legend className="mb-1.5 font-titulo text-lg font-semibold">
          {t.redes}
        </legend>
        <p className="text-sm text-niebla">{t.redesAyuda}</p>
        <div className="grid gap-4.5 sm:grid-cols-2">
          {CAJAS.map(([red, caja]) => (
            <CampoTexto
              key={red}
              nombre={caja}
              etiqueta={REDES[red].nombre}
              type="url"
              placeholder={REDES[red].ejemplo}
            />
          ))}
        </div>
      </fieldset>
    </>
  )
}

// De la base de datos a las cajas.
function aFormulario(fila) {
  return Object.fromEntries(
    CAJAS.map(([red, caja]) => [caja, fila.redes?.[red]]),
  )
}

// De las cajas a la base de datos. Si hay otras redes guardadas, se conservan.
function aBase(valores, fila) {
  const redes = { ...fila.redes }
  for (const [red, caja] of CAJAS) {
    if (valores[caja]) redes[red] = valores[caja]
    else delete redes[red]
  }
  return { disponible: valores.disponible, redes }
}

export const ajustes = {
  tabla: 'ajustes',
  textos: t,
  esquema,
  vacio,
  campos,
  aFormulario,
  aBase,
}
