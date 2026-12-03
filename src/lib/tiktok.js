// Número del video en un enlace de TikTok, o null si no lo trae (por ejemplo, en
// los enlaces cortos de vm.tiktok.com).
export function idTikTok(url) {
  return /tiktok\.com\/@[^/]+\/video\/(\d+)/.exec(url)?.[1] ?? null
}

// Reproductor oficial. rel=0: al terminar solo sugiere videos de la misma cuenta.
export function urlReproductor(id) {
  return `https://www.tiktok.com/player/v1/${id}?autoplay=1&rel=0`
}
