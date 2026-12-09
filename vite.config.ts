import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

declare const process: { env: Record<string, string | undefined> }

/**
 * Las redes sociales necesitan la dirección completa de la imagen de vista previa.
 * En Vercel se toma sola del dominio de producción; también se puede fijar con SITE_URL
 * (ej. SITE_URL=https://taxifer2027.com).
 */
function urlDelSitio(): Plugin {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const url = (process.env.SITE_URL || (vercel ? `https://${vercel}` : '')).replace(/\/$/, '')
  return {
    name: 'url-del-sitio',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', url),
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), urlDelSitio()],
})
