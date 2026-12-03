// Tiro de básquet con gravedad simple. Las medidas son las del dibujo (400 × 300).

export const CANCHA = { ancho: 400, alto: 300, piso: 272 }
export const BALON = { x: 92, y: 226, radio: 15 }
export const ANCHO_ARO = 58
export const TABLERO = { aparte: 8, arriba: 58, abajo: 10 }

// El aro cambia de sitio después de cada enceste. x, y: su extremo izquierdo.
export const AROS = [
  { x: 280, y: 130 },
  { x: 190, y: 120 },
  { x: 322, y: 78 },
]

const GRAVEDAD = 900
const PASO = 1 / 240
const PASOS_POR_CUADRO = 4 // un punto por cada 1/60 de segundo
const MAX_CUADROS = 210
const REBOTE = 0.55
const CUADROS_EN_EL_PISO = 24
const GROSOR_ARO = 2

// angulo: grados sobre el piso. fuerza: de 0 a 100.
function velocidad(angulo, fuerza) {
  const rapidez = 300 + fuerza * 5
  const radianes = (angulo * Math.PI) / 180
  return { x: rapidez * Math.cos(radianes), y: -rapidez * Math.sin(radianes) }
}

// Puntos del comienzo del tiro, para apuntar.
export function guia(angulo, fuerza) {
  const v = velocidad(angulo, fuerza)
  return Array.from({ length: 8 }, (_, i) => {
    const t = (i + 1) * 0.045
    return {
      x: BALON.x + v.x * t,
      y: BALON.y + v.y * t + (GRAVEDAD * t * t) / 2,
    }
  })
}

// Calcula el tiro entero: { puntos: [{ x, y }], enceste }
// "enceste" es el número del punto en que entra, o -1 si falla.
export function simular(angulo, fuerza, aro) {
  const v = velocidad(angulo, fuerza)
  const p = { x: BALON.x, y: BALON.y }
  const extremos = [aro.x, aro.x + ANCHO_ARO]
  const tablero = aro.x + ANCHO_ARO + TABLERO.aparte
  const puntos = [{ ...p }]
  let enceste = -1
  let anulado = false // entró por debajo: no vale
  let pisoEn = -1

  for (let cuadro = 1; cuadro <= MAX_CUADROS; cuadro++) {
    for (let i = 0; i < PASOS_POR_CUADRO; i++) {
      const antes = p.y
      v.y += GRAVEDAD * PASO
      p.x += v.x * PASO
      p.y += v.y * PASO

      for (const x of extremos) {
        const lejos = Math.hypot(p.x - x, p.y - aro.y)
        const tope = BALON.radio + GROSOR_ARO
        if (lejos >= tope || lejos === 0) continue
        const nx = (p.x - x) / lejos
        const ny = (p.y - aro.y) / lejos
        const choque = v.x * nx + v.y * ny
        if (choque < 0) {
          v.x -= (1 + REBOTE) * choque * nx
          v.y -= (1 + REBOTE) * choque * ny
        }
        p.x = x + nx * tope
        p.y = aro.y + ny * tope
      }

      const alAlto =
        p.y > aro.y - TABLERO.arriba && p.y < aro.y + TABLERO.abajo
      const toca = p.x + BALON.radio > tablero && p.x < tablero
      if (alAlto && toca && v.x > 0) {
        p.x = tablero - BALON.radio
        v.x *= -REBOTE
      }

      const dentro = p.x > extremos[0] && p.x < extremos[1]
      if (dentro && antes >= aro.y && p.y < aro.y) anulado = true
      if (dentro && antes < aro.y && p.y >= aro.y && !anulado && enceste < 0) {
        enceste = cuadro
      }

      if (p.y + BALON.radio > CANCHA.piso && v.y > 0) {
        p.y = CANCHA.piso - BALON.radio
        v.y *= -REBOTE
        v.x *= 0.7
        if (pisoEn < 0) pisoEn = cuadro
      }
    }
    puntos.push({ ...p })
    const seFue = p.x < -40 || p.x > CANCHA.ancho + 40
    if (seFue || (pisoEn >= 0 && cuadro - pisoEn > CUADROS_EN_EL_PISO)) break
  }
  return { puntos, enceste }
}
