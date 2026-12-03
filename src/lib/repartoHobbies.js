const sinTildes = (texto) =>
  texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

// Reparte lo publicado en el panel entre los minijuegos.
// - El hobby va al juego que tiene su mismo ícono.
// - La foto va al juego que nombra en su pie; si no hay, sirve la imagen del hobby.
// Lo que no calza con ningún juego queda en "otrosHobbies" y "otrasFotos".
export function repartirHobbies(juegos, hobbies, fotos) {
  const usados = new Set()

  const reparto = juegos.map((juego) => {
    const hobby = hobbies.find((h) => h.icono === juego.icono)
    const foto = fotos.find((f) => {
      const pie = sinTildes(`${f.pie_es ?? ''} ${f.pie_en ?? ''}`)
      return !usados.has(f) && juego.palabras.test(pie)
    })
    usados.add(hobby).add(foto)

    const deHobby = hobby?.imagen_path && {
      imagen_path: hobby.imagen_path,
      pie_es: hobby.titulo_es,
      pie_en: hobby.titulo_en,
    }
    return { juego, hobby, foto: foto ?? deHobby ?? null }
  })

  return {
    reparto,
    otrosHobbies: hobbies.filter((h) => !usados.has(h)),
    otrasFotos: fotos.filter((f) => !usados.has(f)),
  }
}
