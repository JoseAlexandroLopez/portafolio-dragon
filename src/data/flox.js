// Datos de FLOX. Sus textos están en src/i18n.

export const ENLACES_FLOX = {
  web: 'https://floxdeveloper10.github.io/flox-web/',
  tiktok: 'https://www.tiktok.com/@flox_developer',
}

// "pronto" marca las líneas que todavía no salen.
export const LINEAS = [
  { id: 'web', nombre: 'FLOX Web', icono: 'ventana' },
  { id: 'auto', nombre: 'FLOX Auto', icono: 'flujo' },
  { id: 'sense', nombre: 'FLOX Sense', icono: 'sensor', pronto: true },
]

// Estos colores son de FLOX: solo se usan dentro de su tarjeta.
export const MARCA_FLOX = {
  fondo: '#2D1450',
  lema: '#FFC21A',
  paleta: [
    { id: 'fucsia', hex: '#E8185D' },
    { id: 'morado', hex: '#2D1450' },
    { id: 'naranja', hex: '#FF6B1A' },
    { id: 'amarillo', hex: '#FFC21A' },
    { id: 'turquesa', hex: '#00B8A9' },
    { id: 'crema', hex: '#FFF6EC' },
  ],
}
