// Minijuegos de "Fuera del código". Sus textos están en src/i18n, con su ícono como clave.
// "icono" une cada juego con el hobby que tenga ese ícono en el panel.
// "palabras" une cada juego con las fotos que lo nombran en su pie (sin tildes).
export const JUEGOS = [
  { icono: 'pincel', palabras: /pint|dibuj|cuadro|oleo|acuarela|paint|draw/ },
  { icono: 'torre', palabras: /ajedrez|chess|jaque/ },
  { icono: 'balon', palabras: /basquet|basket|baloncesto|canasta/ },
  { icono: 'guante', palabras: /\bbox(eo|ing|eando|eador)?\b|\bring\b/ },
]
