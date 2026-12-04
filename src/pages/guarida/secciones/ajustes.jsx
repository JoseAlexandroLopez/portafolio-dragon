import { z } from 'zod'
import CampoTexto from '../../../components/guarida/formulario/CampoTexto'
import Interruptor from '../../../components/guarida/formulario/Interruptor'
import { REDES } from '../../../data/opciones'
import { IDIOMA } from '../../../data/idiomaPanel'
import { correo, url } from '../../../lib/esquemas'

const TEXTOS = {
  es: {
    disponible: 'Disponible para trabajar',
    redes: 'Correo y redes',
    redesAyuda:
      'En Contacto salen correo, LinkedIn, WhatsApp, GitHub y FLOX. Los que dejes vacíos no aparecen.',
    correo: 'Correo',
    correoEjemplo: 'nombre@dominio.com',
  },
  en: {
    disponible: 'Available for work',
    redes: 'Email and social links',
    redesAyuda:
      'Contact shows email, LinkedIn, WhatsApp, GitHub and FLOX. The empty ones do not appear.',
    correo: 'Email',
    correoEjemplo: 'name@domain.com',
  },
}
const t = TEXTOS[IDIOMA]

// La base de datos guarda todo junto: { correo: '...', github: 'https://...' }.
// El formulario tiene una caja por red: red_correo, red_github...
const CAJAS = ['correo', ...Object.keys(REDES)].map((red) => [
  red,
  `red_${red}`,
])

const esquema = z.object({
  disponible: z.boolean(),
  ...Object.fromEntries(CAJAS.map(([, caja]) => [caja, url()])),
  red_correo: correo(),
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
          <CampoTexto
            nombre="red_correo"
            etiqueta={t.correo}
            type="email"
            placeholder={t.correoEjemplo}
          />
          {Object.entries(REDES).map(([red, { nombre, ejemplo }]) => (
            <CampoTexto
              key={red}
              nombre={`red_${red}`}
              etiqueta={nombre}
              type="url"
              placeholder={ejemplo}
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
