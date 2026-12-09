/* Exporta un <svg> del sitio a archivo SVG o PNG con las tipografías incrustadas,
   para que el logo se vea igual en Canva, Photoshop, redes, imprenta, etc. */
import kaushan from '@fontsource/kaushan-script/files/kaushan-script-latin-400-normal.woff2?url'
import unb400 from '@fontsource/unbounded/files/unbounded-latin-400-normal.woff2?url'
import unb700 from '@fontsource/unbounded/files/unbounded-latin-700-normal.woff2?url'
import unb900 from '@fontsource/unbounded/files/unbounded-latin-900-normal.woff2?url'
import fraunI from '@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2?url'

const FUENTES: [string, string, string, string][] = [
  ["'Kaushan Script'", kaushan, '400', 'normal'],
  ["'Unbounded'", unb400, '400', 'normal'],
  ["'Unbounded'", unb700, '700', 'normal'],
  ["'Unbounded'", unb900, '900', 'normal'],
  ["'Fraunces Variable'", fraunI, '100 900', 'italic'],
]

let cacheCss: string | null = null

async function aBase64(url: string) {
  const blob = await (await fetch(url)).blob()
  return new Promise<string>((ok) => {
    const r = new FileReader()
    r.onload = () => ok(String(r.result))
    r.readAsDataURL(blob)
  })
}

async function cssFuentes() {
  if (cacheCss) return cacheCss
  const partes = await Promise.all(
    FUENTES.map(async ([fam, url, w, s]) => `@font-face{font-family:${fam};src:url(${await aBase64(url)}) format('woff2');font-weight:${w};font-style:${s};}`),
  )
  cacheCss = partes.join('')
  return cacheCss
}

export async function svgComoTexto(svg: SVGSVGElement, ancho = 2000) {
  const clon = svg.cloneNode(true) as SVGSVGElement
  const vb = svg.viewBox.baseVal
  clon.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  clon.setAttribute('width', String(ancho))
  clon.setAttribute('height', String(Math.round((ancho * vb.height) / vb.width)))
  clon.removeAttribute('class')
  // quitar animaciones para la exportación
  clon.querySelectorAll('[class]').forEach((el) => el.removeAttribute('class'))
  const style = document.createElementNS('http://www.w3.org/2000/svg', 'style')
  style.textContent = await cssFuentes()
  clon.insertBefore(style, clon.firstChild)
  return new XMLSerializer().serializeToString(clon)
}

function descargar(blob: Blob, nombre: string) {
  const url = URL.createObjectURL(blob)
  const a = Object.assign(document.createElement('a'), { href: url, download: nombre })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}

export async function descargarSVG(svg: SVGSVGElement, nombre: string) {
  const txt = await svgComoTexto(svg)
  descargar(new Blob([txt], { type: 'image/svg+xml' }), `${nombre}.svg`)
}

export async function descargarPNG(svg: SVGSVGElement, nombre: string, ancho = 3000, fondo?: string) {
  const txt = await svgComoTexto(svg, ancho)
  const img = new Image()
  const url = URL.createObjectURL(new Blob([txt], { type: 'image/svg+xml' }))
  await new Promise<void>((ok, mal) => {
    img.onload = () => ok()
    img.onerror = mal
    img.src = url
  })
  // pequeña espera para que el navegador aplique las fuentes incrustadas
  await new Promise((r) => setTimeout(r, 120))
  const c = document.createElement('canvas')
  c.width = img.naturalWidth
  c.height = img.naturalHeight
  const ctx = c.getContext('2d')!
  if (fondo) {
    ctx.fillStyle = fondo
    ctx.fillRect(0, 0, c.width, c.height)
  }
  ctx.drawImage(img, 0, 0)
  URL.revokeObjectURL(url)
  c.toBlob((b) => b && descargar(b, `${nombre}.png`), 'image/png')
}
