import { CANALES } from '../data/contacto'

// Cómo se lee cada enlace. Si no se entiende, se muestra tal como está.
const LECTURAS = {
  correo: (valor) => valor,
  linkedin: () => 'Jose Alexandro López Mamani',
  whatsapp: leerTelefono,
  github: (valor) =>
    new URL(valor).pathname.split('/').filter(Boolean).at(-1) ?? valor,
  flox: (_, idioma) =>
    idioma === 'en' ? 'Website and social media' : 'Sitio web y redes',
}

// https://wa.me/51999888777 -> +51 999 888 777
function leerTelefono(valor) {
  const { pathname, searchParams } = new URL(valor)
  const numero = searchParams.get('phone') ?? pathname.slice(1)
  const cifras = numero.replace(/\D/g, '')
  if (cifras.length < 8) return 'WhatsApp'
  const peru = /^51(\d{3})(\d{3})(\d{3})$/.exec(cifras)
  return peru ? `+51 ${peru.slice(1).join(' ')}` : `+${cifras}`
}

function leer(canal, valor, idioma) {
  try {
    return LECTURAS[canal](valor, idioma)
  } catch {
    return valor
  }
}

// De "redes" (tabla ajustes) a la lista de enlaces. Los vacíos no salen.
export function canalesDe(redes, idioma) {
  return Object.keys(CANALES)
    .filter((canal) => redes?.[canal])
    .map((canal) => ({
      canal,
      nombre: CANALES[canal][idioma],
      texto: leer(canal, redes[canal], idioma),
      externo: canal !== 'correo',
      href: canal === 'correo' ? `mailto:${redes[canal]}` : redes[canal],
    }))
}
