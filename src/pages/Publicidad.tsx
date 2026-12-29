import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { toPng, getFontEmbedCSS } from 'html-to-image'
import JSZip from 'jszip'
import { ChevronLeft, ChevronRight, Download, ImagePlus, Loader2, Package, RotateCcw, Trash2 } from 'lucide-react'
import Poster from '../components/Poster'
import PosterFiesta from '../components/PosterFiesta'
import { FORMATOS, POSTS_BASE, type DatosPost, type Formato } from '../data/publicidad'
import { TituloSeccion } from '../components/ui'
import GaleriaInvitaciones from '../components/Invitaciones'

/** Muestra un nodo de tamaño real (1080 px) reducido al ancho disponible */
function Escala({ ancho, w, h, children }: { ancho: number; w: number; h: number; children: ReactNode }) {
  const k = ancho / w
  return (
    <div style={{ width: ancho, height: h * k, overflow: 'hidden', position: 'relative' }}>
      <div style={{ width: w, height: h, transform: `scale(${k})`, transformOrigin: 'top left' }}>{children}</div>
    </div>
  )
}

/** Mide el ancho de un elemento; usa ref de función para volver a medir si el elemento cambia */
function useAncho<T extends HTMLElement>() {
  const [el, setEl] = useState<T | null>(null)
  const [ancho, setAncho] = useState(0)
  useEffect(() => {
    if (!el) return
    setAncho(Math.floor(el.getBoundingClientRect().width))
    const ro = new ResizeObserver(([e]) => setAncho(Math.floor(e.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [el])
  const ref = useCallback((n: T | null) => setEl(n), [])
  return [ref, ancho] as const
}

const ETIQUETAS: Record<string, string> = {
  lanzamiento: 'Lanzamiento',
  candidata: 'Candidata a reina',
}

type Linea = 'A' | 'B' | 'AB'
const LINEAS: { id: Linea; titulo: string; desc: string }[] = [
  { id: 'A', titulo: 'A · Elegante', desc: 'Crema, dorado y serif, inspirada en BarbeFer' },
  { id: 'B', titulo: 'B · Fiesta Taxifer', desc: 'Propuesta propia: color, papel picado y 3D' },
  { id: 'AB', titulo: 'Comparar A / B', desc: 'Ver ambas lado a lado' },
]

const CORTOS: (keyof DatosPost)[] = ['dia', 'diaSemana', 'mes', 'hora']

function leerLinea(): Linea {
  const v = typeof localStorage !== 'undefined' ? localStorage.getItem('taxifer-linea') : null
  return v === 'A' || v === 'B' || v === 'AB' ? v : 'B'
}

function nombreArchivo(d: DatosPost, f: Formato, l: 'A' | 'B' = 'A') {
  return `taxifer2027-${l === 'B' ? 'fiesta-' : ''}${d.id}-${f}.png`
}

async function capturar(nodo: HTMLElement, f: Formato, fontEmbedCSS?: string) {
  const { w, h } = FORMATOS[f]
  return toPng(nodo, { width: w, height: h, pixelRatio: 1, cacheBust: true, fontEmbedCSS })
}

export default function Publicidad() {
  const [posts, setPosts] = useState<DatosPost[]>(POSTS_BASE)
  const [sel, setSel] = useState(POSTS_BASE[2].id)
  const [formato, setFormato] = useState<Formato>('post')
  const [fotos, setFotos] = useState<Record<string, string>>({})
  const [ocupado, setOcupado] = useState<string | null>(null)
  const [contRef, anchoGrande] = useAncho<HTMLDivElement>()
  const [linea, setLineaEstado] = useState<Linea>(leerLinea)
  const setLinea = (l: Linea) => {
    setLineaEstado(l)
    localStorage.setItem('taxifer-linea', l)
  }
  const vistaRef = useRef<HTMLDivElement>(null)
  const nodos = useRef<Record<string, HTMLDivElement | null>>({})
  const nodoGrande = useRef<HTMLDivElement>(null)
  const nodoGrandeB = useRef<HTMLDivElement>(null)
  const lineas: ('A' | 'B')[] = linea === 'AB' ? ['A', 'B'] : [linea]

  const actual = posts.find((p) => p.id === sel)!
  const indice = posts.findIndex((p) => p.id === sel)
  const { w, h } = FORMATOS[formato]
  const GAP = 16
  const anchoTarjeta = Math.max(0, linea === 'AB' ? Math.floor((anchoGrande - GAP) / 2) : anchoGrande)
  const mover = (d: number) => setSel(posts[(indice + d + posts.length) % posts.length].id)
  const elegir = (id: string) => {
    setSel(id)
    vistaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // ← → para pasar de pieza (si no se está escribiendo)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('input, textarea, select')) return
      if (e.key === 'ArrowLeft') setSel((s) => posts[(posts.findIndex((p) => p.id === s) - 1 + posts.length) % posts.length].id)
      if (e.key === 'ArrowRight') setSel((s) => posts[(posts.findIndex((p) => p.id === s) + 1) % posts.length].id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [posts])
  const editar = (k: keyof DatosPost, v: string) => setPosts((ps) => ps.map((p) => (p.id === sel ? { ...p, [k]: v } : p)))

  const descargarUno = async () => {
    setOcupado('Generando imagen…')
    try {
      for (const l of lineas) {
        const n = l === 'A' ? nodoGrande.current : nodoGrandeB.current
        if (!n) continue
        const url = await capturar(n, formato)
        Object.assign(document.createElement('a'), { href: url, download: nombreArchivo(actual, formato, l) }).click()
      }
    } finally {
      setOcupado(null)
    }
  }

  const descargarTodo = async () => {
    setOcupado('Preparando la campaña completa…')
    try {
      const zip = new JSZip()
      const primero = nodos.current[`${lineas[0]}-${posts[0].id}`]!
      const css = await getFontEmbedCSS(primero)
      const total = posts.length * lineas.length
      let k = 0
      for (const l of lineas) {
        for (const [i, p] of posts.entries()) {
          setOcupado(`Generando ${++k} de ${total}…`)
          const n = nodos.current[`${l}-${p.id}`]
          if (!n) continue
          const url = await capturar(n, formato, css)
          const carpeta = lineas.length > 1 ? (l === 'A' ? 'A-elegante/' : 'B-fiesta/') : ''
          zip.file(`${carpeta}${String(i + 1).padStart(2, '0')}-${nombreArchivo(p, formato, l)}`, url.split(',')[1], { base64: true })
        }
      }
      const blob = await zip.generateAsync({ type: 'blob' })
      const url = URL.createObjectURL(blob)
      Object.assign(document.createElement('a'), { href: url, download: `taxifer2027-campaña-${linea === 'AB' ? 'A-y-B' : linea === 'B' ? 'fiesta' : 'elegante'}-${formato}.zip` }).click()
      setTimeout(() => URL.revokeObjectURL(url), 2000)
    } finally {
      setOcupado(null)
    }
  }

  const campos: [keyof DatosPost, string][] =
    actual.estilo === 'candidata'
      ? [['nombre', 'Nombre'], ['apellido', 'Apellido'], ['ante', 'Antetítulo'], ['nota', 'Frase'], ['dia', 'Día'], ['mes', 'Mes'], ['hora', 'Hora'], ['lugar', 'Lugar']]
      : [['ante', 'Antetítulo'], ['titulo', 'Título'], ['diaSemana', 'Día de la semana'], ['dia', 'Día'], ['mes', 'Mes'], ['hora', 'Hora'], ['lugar', 'Lugar']]

  return (
    <div className="pt-32 pb-24">
      <section className="mx-auto max-w-7xl px-4">
        <TituloSeccion etiqueta="Kit de campaña" titulo="Publicidad" script="de feria" />
        <p className="mx-auto -mt-4 mb-10 max-w-2xl text-center text-lg text-white/75">
          Dos líneas gráficas para elegir. Compáralas, edita los textos, sube una foto y descarga cada pieza o la campaña completa.
        </p>

        {/* línea gráfica */}
        <div role="radiogroup" aria-label="Línea gráfica" className="mx-auto mb-6 grid max-w-3xl grid-cols-3 gap-2 sm:gap-3">
          {LINEAS.map((l) => (
            <button key={l.id} role="radio" aria-checked={linea === l.id} onClick={() => setLinea(l.id)} className={`rounded-2xl px-3 py-2.5 text-center sm:px-4 sm:py-3 sm:text-left transition-all ring-2 ${linea === l.id ? 'bg-white text-noche ring-sol shadow-[0_6px_0_#c98a00]' : 'bg-white/5 ring-white/10 hover:bg-white/10 hover:-translate-y-0.5'}`}>
              <span className="block font-display text-sm font-black sm:text-base">{l.titulo}</span>
              <span className={`hidden text-sm sm:block ${linea === l.id ? 'text-noche/70' : 'text-white/60'}`}>{l.desc}</span>
            </button>
          ))}
        </div>

        {/* formato */}
        <div className="mb-8 flex justify-center gap-2">
          {(Object.keys(FORMATOS) as Formato[]).map((f) => (
            <button key={f} aria-pressed={formato === f} onClick={() => setFormato(f)} className={`rounded-full px-3 py-2 text-sm sm:px-5 sm:py-2.5 sm:text-base font-bold transition-all ${formato === f ? 'bg-sol text-noche shadow-[0_4px_0_#c98a00]' : 'bg-white/10 hover:bg-white/20'}`}>
              {FORMATOS[f].nombre} <span className="ml-1 hidden text-xs opacity-60 sm:inline">{FORMATOS[f].w}×{FORMATOS[f].h}</span>
            </button>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* vista grande */}
          <div ref={vistaRef} className="mx-auto w-full scroll-mt-28" style={{ maxWidth: linea === 'AB' ? (formato === 'historia' ? 760 : 900) : formato === 'historia' ? 460 : 640 }}>
            {/* navegación entre piezas */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <button onClick={() => mover(-1)} aria-label="Pieza anterior" className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <ChevronLeft size={20} />
              </button>
              <div className="min-w-0 text-center">
                <p className="truncate font-display font-black">{ETIQUETAS[actual.id] ?? actual.titulo}</p>
                <p className="text-xs text-white/50">
                  Pieza {indice + 1} de {posts.length} · {linea === 'AB' ? 'A y B' : LINEAS.find((l) => l.id === linea)!.titulo}<span className="hidden sm:inline"> · usa ← →</span>
                </p>
              </div>
              <button onClick={() => mover(1)} aria-label="Pieza siguiente" className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <ChevronRight size={20} />
              </button>
            </div>
            <div ref={contRef} className="grid" style={{ gap: GAP, gridTemplateColumns: `repeat(${lineas.length}, minmax(0, 1fr))` }}>
              {lineas.map((l) => (
                <div key={l}>
                  {linea === 'AB' && <p className="mb-2 text-center font-display font-black text-sm">{l === 'A' ? 'A · Elegante' : 'B · Fiesta Taxifer'}</p>}
                  <div className="overflow-hidden rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
                    <Escala ancho={anchoTarjeta} w={w} h={h}>
                      {l === 'A' ? (
                        <Poster ref={nodoGrande} datos={actual} formato={formato} foto={fotos[actual.id]} />
                      ) : (
                        <PosterFiesta ref={nodoGrandeB} datos={actual} formato={formato} foto={fotos[actual.id]} />
                      )}
                    </Escala>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* editor */}
          <aside className="rounded-3xl bg-noche-2 p-6 ring-1 ring-white/10 h-fit lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-widest text-sol">Editar pieza</p>
            <h3 className="font-display font-black text-xl">{ETIQUETAS[actual.id] ?? actual.titulo}</h3>
            <p className="mt-1 text-xs text-white/50">Los cambios se aplican a la línea A y a la B.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {campos.map(([k, label]) => (
                <label key={k} className={`block ${CORTOS.includes(k) ? '' : 'col-span-2'}`}>
                  <span className="text-xs font-bold uppercase tracking-widest text-white/50">{label}</span>
                  {k === 'nota' ? (
                    <textarea value={String(actual[k] ?? '')} onChange={(e) => editar(k, e.target.value)} rows={3} className="mt-1 w-full rounded-xl bg-white/10 px-3 py-2 outline-none ring-1 ring-white/10 focus:ring-sol" />
                  ) : (
                    <input value={String(actual[k] ?? '')} onChange={(e) => editar(k, e.target.value)} className="mt-1 w-full rounded-xl bg-white/10 px-3 py-2 outline-none ring-1 ring-white/10 focus:ring-sol" />
                  )}
                </label>
              ))}
              {actual.estilo !== 'candidata' && linea !== 'B' && (
                <label className="col-span-2 block">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/50">Estilo (solo línea A)</span>
                  <select value={actual.estilo} onChange={(e) => editar('estilo', e.target.value)} className="mt-1 w-full rounded-xl bg-white/10 px-3 py-2 outline-none ring-1 ring-white/10">
                    <option value="claro" className="text-noche">Elegante claro (día)</option>
                    <option value="noche" className="text-noche">Noche de gala</option>
                  </select>
                </label>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm font-bold hover:bg-white/20">
                <ImagePlus size={16} /> {fotos[actual.id] ? 'Cambiar foto' : 'Subir foto'}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0]
                    if (f) setFotos((m) => ({ ...m, [actual.id]: URL.createObjectURL(f) }))
                    e.target.value = ''
                  }}
                />
              </label>
              {fotos[actual.id] && (
                <button onClick={() => setFotos((m) => { const r = { ...m }; delete r[actual.id]; return r })} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm font-bold hover:bg-white/20">
                  <Trash2 size={16} /> Quitar foto
                </button>
              )}
              <button onClick={() => setPosts((ps) => ps.map((p) => (p.id === sel ? POSTS_BASE.find((b) => b.id === sel)! : p)))} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-sm font-bold hover:bg-white/20">
                <RotateCcw size={16} /> Restaurar
              </button>
            </div>

            <div className="mt-6 space-y-2">
              <button disabled={!!ocupado} onClick={descargarUno} className="flex w-full items-center justify-center gap-2 rounded-full bg-sol px-5 py-3.5 font-display font-black text-noche shadow-[0_5px_0_#c98a00] disabled:opacity-50">
                <Download size={18} /> {linea === 'AB' ? 'Descargar A y B' : 'Descargar esta pieza'}
              </button>
              <button disabled={!!ocupado} onClick={descargarTodo} className="flex w-full items-center justify-center gap-2 rounded-full bg-fucsia px-5 py-3.5 font-display font-black shadow-[0_5px_0_#9b1452] disabled:opacity-50">
                <Package size={18} /> Campaña completa (.zip)
              </button>
              <p aria-live="polite" className="flex min-h-5 items-center justify-center gap-2 text-center text-sm text-sol">
                {ocupado && <Loader2 size={14} className="animate-spin" />}
                {ocupado ?? (linea === 'AB' ? `El .zip incluye ${posts.length * 2} imágenes (A y B)` : `El .zip incluye ${posts.length} imágenes`)}
              </p>
            </div>
          </aside>
        </div>

        {/* galería de campaña */}
        <div className="mt-20 mb-6 flex flex-wrap items-end justify-between gap-2">
          <h3 className="font-display font-black text-3xl">Toda la campaña · {posts.length} piezas</h3>
          <p className="text-sm text-white/50">Toca una pieza para editarla</p>
        </div>
        <div className={`grid gap-4 ${linea === 'AB' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'}`}>
          {posts.map((p) => (
            <button key={p.id} aria-current={p.id === sel} onClick={() => elegir(p.id)} className={`group text-left rounded-xl overflow-hidden ring-2 transition-all hover:-translate-y-1 ${p.id === sel ? 'ring-sol' : 'ring-transparent hover:ring-white/30'}`}>
              <div className={linea === 'AB' ? 'grid grid-cols-2 gap-1' : ''}>
                {lineas.map((l) => (
                  <Miniatura key={l}>
                    {(ancho) => (
                      <Escala ancho={ancho} w={w} h={h}>
                        {l === 'A' ? (
                          <Poster ref={(n) => { nodos.current[`A-${p.id}`] = n }} datos={p} formato={formato} foto={fotos[p.id]} />
                        ) : (
                          <PosterFiesta ref={(n) => { nodos.current[`B-${p.id}`] = n }} datos={p} formato={formato} foto={fotos[p.id]} />
                        )}
                      </Escala>
                    )}
                  </Miniatura>
                ))}
              </div>
              <div className="bg-noche-2 px-3 py-2">
                <p className="truncate text-xs font-bold">{ETIQUETAS[p.id] ?? p.titulo}</p>
                <p className="truncate text-[11px] text-white/50">{p.dia ? `${p.diaSemana} ${p.dia} de ${p.mes.toLowerCase()}` : '11 al 16 de enero'}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <h3 className="mx-auto mb-6 max-w-7xl px-4 font-display text-3xl font-black">Invitaciones oficiales</h3>
        <GaleriaInvitaciones />
      </section>
    </div>
  )
}

function Miniatura({ children }: { children: (ancho: number) => ReactNode }) {
  const [ref, ancho] = useAncho<HTMLDivElement>()
  return <div ref={ref}>{ancho > 0 && children(ancho)}</div>
}
