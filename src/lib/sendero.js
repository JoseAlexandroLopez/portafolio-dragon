// Forma del sendero de la trayectoria. El punto x = 0 es la primera parada.

export const PASO = 240 // px entre una parada y la siguiente
export const ALTO = 390 // alto del paisaje
export const MARGEN = 700 // sendero que sobra a cada lado

// Altura de cada parada. Si hay más de seis, se repiten.
const ALTURAS = [281, 247, 285, 251, 277, 257]

export function alturaDe(parada) {
  return ALTURAS[parada % ALTURAS.length]
}

// Altura en cualquier punto: 1.5 es la mitad entre la segunda y la tercera parada.
export function alturaEn(avance) {
  const parada = Math.floor(avance)
  const t = avance - parada
  const desde = alturaDe(parada)
  return desde + (alturaDe(parada + 1) - desde) * (3 - 2 * t) * t * t
}

// La misma curva, como trazo de SVG.
export function trazoSendero(total) {
  const partes = [`M ${-MARGEN} ${alturaDe(0)} H 0`]
  for (let i = 1; i < total; i++) {
    const x = i * PASO
    const antes = alturaDe(i - 1)
    const y = alturaDe(i)
    partes.push(
      `C ${x - (PASO * 2) / 3} ${antes} ${x - PASO / 3} ${y} ${x} ${y}`,
    )
  }
  partes.push(`H ${(total - 1) * PASO + MARGEN}`)
  return partes.join(' ')
}
