// Mate en una jugada: juegan las rojas y la torre va a d8.
// Las casillas se nombran como en el ajedrez: de "a1" (abajo a la izquierda) a "h8".

const COLUMNAS = 'abcdefgh'

export const columnaDe = (casilla) => COLUMNAS.indexOf(casilla[0])
export const filaDe = (casilla) => 8 - Number(casilla[1])

// Fila y columna van de 0 a 7, desde arriba a la izquierda. Fuera del tablero, null.
export function casillaEn(columna, fila) {
  const dentro = columna >= 0 && columna < 8 && fila >= 0 && fila < 8
  return dentro ? `${COLUMNAS[columna]}${8 - fila}` : null
}

// En el orden en que se dibujan: a8, b8… h1.
export const CASILLAS = Array.from({ length: 64 }, (_, i) =>
  casillaEn(i % 8, Math.floor(i / 8)),
)

const poner = (bando, tipo, ...casillas) =>
  casillas.map((casilla) => ({ id: `${bando}-${casilla}`, bando, tipo, casilla }))

export const POSICION = [
  ...poner('rojas', 'rey', 'g1'),
  ...poner('rojas', 'torre', 'd1'),
  ...poner('rojas', 'peon', 'a3', 'f2', 'g2', 'h2'),
  ...poner('negras', 'rey', 'g8'),
  ...poner('negras', 'torre', 'b2'),
  ...poner('negras', 'caballo', 'a5'),
  ...poner('negras', 'peon', 'a7', 'f7', 'g7', 'h7'),
]

export const MATE = { id: 'rojas-d1', casilla: 'd8', rey: 'g8' }

const RECTAS = [
  [0, -1],
  [0, 1],
  [-1, 0],
  [1, 0],
]
const DIAGONALES = [
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1],
]

// Casillas a las que puede ir una pieza roja. Las rojas suben por el tablero.
export function jugadasDe({ tipo, casilla }, piezas) {
  const en = (c) => piezas.find((pieza) => pieza.casilla === c)
  const mover = ([x, y], pasos = 1) =>
    casillaEn(columnaDe(casilla) + x * pasos, filaDe(casilla) + y * pasos)

  if (tipo === 'torre') {
    return RECTAS.flatMap((rumbo) => {
      const camino = []
      for (let n = 1; n < 8; n++) {
        const destino = mover(rumbo, n)
        if (!destino || en(destino)?.bando === 'rojas') break
        camino.push(destino)
        if (en(destino)) break
      }
      return camino
    })
  }

  if (tipo === 'rey') {
    return [...RECTAS, ...DIAGONALES]
      .map((rumbo) => mover(rumbo))
      .filter((c) => c && en(c)?.bando !== 'rojas')
  }

  // Peón: avanza uno (dos desde su fila inicial) y captura en diagonal.
  const avances = []
  const [uno, dos] = [mover([0, -1]), mover([0, -1], 2)]
  if (uno && !en(uno)) {
    avances.push(uno)
    if (casilla[1] === '2' && !en(dos)) avances.push(dos)
  }
  const capturas = [mover([-1, -1]), mover([1, -1])].filter(
    (c) => c && en(c)?.bando === 'negras',
  )
  return [...avances, ...capturas]
}
