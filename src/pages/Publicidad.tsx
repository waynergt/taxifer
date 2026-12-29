import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { toPng, getFontEmbedCSS } from 'html-to-image'
import JSZip from 'jszip'
import { ChevronLeft, ChevronRight, Download, ImagePlus, Loader2, Package, RotateCcw, Trash2 } from 'lucide-react'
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

const CORTOS: (keyof DatosPost)[] = ['dia', 'diaSemana', 'mes', 'hora']

function nombreArchivo(d: DatosPost, f: Formato) {
  return `taxifer2027-${d.id}-${f}.png`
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
  const vistaRef = useRef<HTMLDivElement>(null)
  const nodos = useRef<Record<string, HTMLDivElement | null>>({})
  const nodoGrande = useRef<HTMLDivElement>(null)

  const actual = posts.find((p) => p.id === sel)!
  const indice = posts.findIndex((p) => p.id === sel)
  const { w, h } = FORMATOS[formato]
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
      if (!nodoGrande.current) return
      const url = await capturar(nodoGrande.current, formato)
      Object.assign(document.createElement('a'), { href: url, download: nombreArchivo(actual, formato) }).click()
    } finally {
      setOcupado(null)
    }
  }

  const descargarTodo = async () => {
    setOcupado('Preparando la campaña completa…')
    try {
      const zip = new JSZip()
      const css = await getFontEmbedCSS(nodos.current[posts[0].id]!)
      for (const [i, p] of posts.entries()) {
        setOcupado(`Generando ${i + 1} de ${posts.length}…`)
        const n = nodos.current[p.id]
        if (!n) continue
        const url = await capturar(n, formato, css)
        zip.file(`${String(i + 1).padStart(2, '0')}-${nombreArchivo(p, formato)}`, url.split(',')[1], { base64: true })
      }
      const blob = await zip.generateAsync({ type: 'blob' })
      const url = URL.createObjectURL(blob)
      Object.assign(document.createElement('a'), { href: url, download: `taxifer2027-campaña-${formato}.zip` }).click()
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
          Las piezas oficiales de la feria. Edita los textos, sube una foto y descarga cada pieza o la campaña completa.
        </p>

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
          <div ref={vistaRef} className="mx-auto w-full scroll-mt-28" style={{ maxWidth: formato === 'historia' ? 460 : 640 }}>
            {/* navegación entre piezas */}
            <div className="mb-4 flex items-center justify-between gap-3">
              <button onClick={() => mover(-1)} aria-label="Pieza anterior" className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <ChevronLeft size={20} />
              </button>
              <div className="min-w-0 text-center">
                <p className="truncate font-display font-black">{ETIQUETAS[actual.id] ?? actual.titulo}</p>
                <p className="text-xs text-white/50">
                  Pieza {indice + 1} de {posts.length}<span className="hidden sm:inline"> · usa ← →</span>
                </p>
              </div>
              <button onClick={() => mover(1)} aria-label="Pieza siguiente" className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                <ChevronRight size={20} />
              </button>
            </div>
            <div ref={contRef}>
              <div className="overflow-hidden rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.5)] ring-1 ring-white/10">
                <Escala ancho={anchoGrande} w={w} h={h}>
                  <PosterFiesta ref={nodoGrande} datos={actual} formato={formato} foto={fotos[actual.id]} />
                </Escala>
              </div>
            </div>
          </div>

          {/* editor */}
          <aside className="rounded-3xl bg-noche-2 p-6 ring-1 ring-white/10 h-fit lg:sticky lg:top-28">
            <p className="text-xs font-bold uppercase tracking-widest text-sol">Editar pieza</p>
            <h3 className="font-display font-black text-xl">{ETIQUETAS[actual.id] ?? actual.titulo}</h3>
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
                <Download size={18} /> Descargar esta pieza
              </button>
              <button disabled={!!ocupado} onClick={descargarTodo} className="flex w-full items-center justify-center gap-2 rounded-full bg-fucsia px-5 py-3.5 font-display font-black shadow-[0_5px_0_#9b1452] disabled:opacity-50">
                <Package size={18} /> Campaña completa (.zip)
              </button>
              <p aria-live="polite" className="flex min-h-5 items-center justify-center gap-2 text-center text-sm text-sol">
                {ocupado && <Loader2 size={14} className="animate-spin" />}
                {ocupado ?? `El .zip incluye ${posts.length} imágenes`}
              </p>
            </div>
          </aside>
        </div>

        {/* galería de campaña */}
        <div className="mt-20 mb-6 flex flex-wrap items-end justify-between gap-2">
          <h3 className="font-display font-black text-3xl">Toda la campaña · {posts.length} piezas</h3>
          <p className="text-sm text-white/50">Toca una pieza para editarla</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {posts.map((p) => (
            <button key={p.id} aria-current={p.id === sel} onClick={() => elegir(p.id)} className={`group text-left rounded-xl overflow-hidden ring-2 transition-all hover:-translate-y-1 ${p.id === sel ? 'ring-sol' : 'ring-transparent hover:ring-white/30'}`}>
              <Miniatura>
                {(ancho) => (
                  <Escala ancho={ancho} w={w} h={h}>
                    <PosterFiesta ref={(n) => { nodos.current[p.id] = n }} datos={p} formato={formato} foto={fotos[p.id]} />
                  </Escala>
                )}
              </Miniatura>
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
