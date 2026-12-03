// Textos de "Fuera del código".
// "icono" une cada juego con el hobby que tenga ese ícono en el panel.
// "palabras" une cada juego con las fotos que lo nombran en su pie (sin tildes).
export const JUEGOS = [
  {
    icono: 'pincel',
    palabras: /pint|dibuj|cuadro|oleo|acuarela|paint|draw/,
    es: {
      nombre: 'Pintura y dibujo',
      titulo: 'Raspa para descubrir',
      reto: 'Pasa el pincel sobre la tinta y aparece una de mis pinturas. Debajo hay una galería con todas.',
    },
    en: {
      nombre: 'Painting and drawing',
      titulo: 'Scratch to reveal',
      reto: 'Brush over the ink and one of my paintings appears. There is a gallery with all of them below.',
    },
  },
  {
    icono: 'torre',
    palabras: /ajedrez|chess|jaque/,
    es: {
      nombre: 'Ajedrez',
      titulo: 'Mate en una jugada',
      texto: 'Pienso varias jugadas adelante, en el tablero y en el código.',
      reto: 'Juegan las rojas: ¿cuál es el mate?',
    },
    en: {
      nombre: 'Chess',
      titulo: 'Mate in one',
      texto: 'I think several moves ahead, on the board and in code.',
      reto: 'Red to move: where is the mate?',
    },
  },
  {
    icono: 'balon',
    palabras: /basquet|basket|baloncesto|canasta/,
    es: {
      nombre: 'Básquet',
      titulo: 'Encesta uno',
      reto: 'Jala el balón hacia atrás y suéltalo. El ángulo importa, como en todo.',
    },
    en: {
      nombre: 'Basketball',
      titulo: 'Make a shot',
      reto: 'Pull the ball back and let go. The angle matters, as in everything.',
    },
  },
  {
    icono: 'guante',
    palabras: /\bbox(eo|ing|eando|eador)?\b|\bring\b/,
    es: {
      nombre: 'Box',
      titulo: 'Tres rounds por semana',
      texto:
        'Entreno box tres veces por semana. La disciplina del ring vuelve conmigo al código.',
    },
    en: {
      nombre: 'Boxing',
      titulo: 'Three rounds a week',
      texto:
        'I train boxing three times a week. The discipline of the ring comes back to the code with me.',
    },
  },
]

export const FUERA_DEL_CODIGO = {
  es: {
    intro:
      'Pinto y dibujo, juego ajedrez, encesto y entreno box tres veces por semana. Cada hobby es un minijuego: pruébalos.',
    videos: 'También edito videos: míralos en FLOX',
    secretos: (n, total) => `Secretos encontrados: ${n} de ${total}`,
    momentos: 'Otros momentos lejos del teclado.',
    galeria: {
      etiqueta: 'Arte',
      titulo: 'Mi galería',
      intro: 'Toca una obra para verla entera.',
    },
  },
  en: {
    intro:
      'I paint and draw, play chess, shoot hoops and box three times a week. Each hobby is a mini-game: try them.',
    videos: 'I also edit videos: watch them in FLOX',
    secretos: (n, total) => `Secrets found: ${n} of ${total}`,
    momentos: 'Other moments away from the keyboard.',
    galeria: {
      etiqueta: 'Art',
      titulo: 'My gallery',
      intro: 'Tap an artwork to see it in full.',
    },
  },
}
