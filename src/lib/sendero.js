// Forma del sendero de la trayectoria. El punto x = 0 es la primera parada.

export const PASO = 340 // px entre una parada y la siguiente
export const ALTO = 390 // alto del paisaje
export const MARGEN = 1200 // sendero que sobra a cada lado

// Altura de cada parada. Si hay más de seis, se repiten.
const ALTURAS = [281, 247, 285, 251, 277, 257]

export function alturaDe(parada) {
  return ALTURAS[parada % ALTURAS.length]
}

export function largoDe(total) {
  return (total - 1) * PASO
}

function curvas(total) {
  const partes = []
  for (let i = 1; i < total; i++) {
    const x = i * PASO
    const antes = alturaDe(i - 1)
    const y = alturaDe(i)
    partes.push(
      `C ${x - (PASO * 2) / 3} ${antes} ${x - PASO / 3} ${y} ${x} ${y}`,
    )
  }
  return partes.join(' ')
}

// Lo que camina el dragón: de la primera a la última parada.
export function trazoCamino(total) {
  return `M 0 ${alturaDe(0)} ${curvas(total)}`
}

// El mismo camino con lo que sobra a los lados, para dibujarlo.
export function trazoSendero(total) {
  return `M ${-MARGEN} ${alturaDe(0)} H 0 ${curvas(total)} H ${largoDe(total) + MARGEN}`
}

// Parte del trazo, de 0 a 1, que hay que caminar para llegar a un punto x.
// "trazo" es un <path> que siempre avanza hacia la derecha.
export function parteHasta(trazo, x) {
  const largo = trazo.getTotalLength()
  let desde = 0
  let hasta = largo
  while (hasta - desde > 0.1) {
    const medio = (desde + hasta) / 2
    if (trazo.getPointAtLength(medio).x < x) desde = medio
    else hasta = medio
  }
  return hasta / largo
}
