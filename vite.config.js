import { appendFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { SECCIONES } from './src/data/secciones.js'

// Dirección pública del sitio, sin "/" al final. En Vercel, si falta
// VITE_SITIO_URL, se usa el dominio de producción que Vercel entrega solo.
function urlDelSitio(env) {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const url = env.VITE_SITIO_URL || (vercel ? `https://${vercel}` : '')
  return url.trim().replace(/\/+$/, '')
}

// Al compilar, crea sitemap.xml con las páginas públicas y agrega su
// dirección a robots.txt. Las direcciones del sitemap deben ser completas.
function sitemap(sitio) {
  return {
    name: 'sitemap',
    apply: 'build',
    generateBundle() {
      if (!sitio) {
        this.warn('Falta VITE_SITIO_URL: no se creó sitemap.xml.')
        return
      }
      const rutas = Object.values(SECCIONES)
        .map(({ ruta }) => ruta)
        .filter((ruta) => !ruta.includes('#'))
      const urls = rutas
        .map((ruta) => `  <url><loc>${sitio}${ruta}</loc></url>`)
        .join('\n')
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
    },
    writeBundle({ dir }) {
      const robots = join(dir, 'robots.txt')
      if (sitio && existsSync(robots)) {
        appendFileSync(robots, `\nSitemap: ${sitio}/sitemap.xml\n`)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const sitio = urlDelSitio(loadEnv(mode, process.cwd(), 'VITE_'))

  return {
    plugins: [react(), tailwindcss(), sitemap(sitio)],
    // Siempre definida, para que index.html nunca muestre %VITE_SITIO_URL%.
    define: {
      'import.meta.env.VITE_SITIO_URL': JSON.stringify(sitio),
    },
  }
})
