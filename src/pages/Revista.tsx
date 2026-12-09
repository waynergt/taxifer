import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, Minimize2 } from 'lucide-react'
import { PAGINAS } from '../magazine/Paginas'
import { FERIA } from '../data/feria'

const DUR = 900 // ms del giro de página

function useEsAncho() {
  const q = '(min-width: 900px)'
  const [ancho, setAncho] = useState(() => matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q)
    const f = () => setAncho(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return ancho
}

type Giro = { dir: 'sig' | 'ant'; frente: ReactNode; reverso: ReactNode } | null

function Cara({ children, lado }: { children: ReactNode; lado: 'izq' | 'der' }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-white">
      {children}
      {/* sombra del lomo */}
      <div className={`pointer-events-none absolute inset-y-0 w-[12%] ${lado === 'izq' ? 'right-0 bg-gradient-to-l' : 'left-0 bg-gradient-to-r'} from-black/25 to-transparent`} />
    </div>
  )
}

export default function Revista() {
  const ancho = useEsAncho()
  const total = PAGINAS.length
  const nodo = (i: number) => (i >= 0 && i < total ? PAGINAS[i].nodo : null)

  /* Modo doble: pliegos [null,0],[1,2],...,[total-1,null] — Modo sencillo: 1 página */
  const pliegos = ancho ? Math.ceil((total + 1) / 2) : total
  const [pos, setPos] = useState(0)
  const [giro, setGiro] = useState<Giro>(null)
  const [pantalla, setPantalla] = useState(false)
  const caja = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setPos(0)
  }, [ancho])

  const izq = (p: number) => (ancho ? 2 * p - 1 : -1)
  const der = (p: number) => (ancho ? 2 * p : p)

  const ir = useCallback(
    (dir: 'sig' | 'ant') => {
      if (giro) return
      const dest = dir === 'sig' ? pos + 1 : pos - 1
      if (dest < 0 || dest >= pliegos) return
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setPos(dest)
      if (dir === 'sig') setGiro({ dir, frente: nodo(der(pos)), reverso: ancho ? nodo(izq(dest)) : null })
      else setGiro({ dir, frente: ancho ? nodo(izq(pos)) : nodo(der(dest)), reverso: ancho ? nodo(der(dest)) : null })
      setTimeout(() => {
        setPos(dest)
        setGiro(null)
      }, DUR)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [giro, pos, pliegos, ancho],
  )

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') ir('sig')
      if (e.key === 'ArrowLeft') ir('ant')
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [ir])

  // deslizar con el dedo
  const inicioX = useRef<number | null>(null)
  const onDown = (e: React.PointerEvent) => (inicioX.current = e.clientX)
  const onUp = (e: React.PointerEvent) => {
    if (inicioX.current === null) return
    const dx = e.clientX - inicioX.current
    inicioX.current = null
    if (Math.abs(dx) > 40) ir(dx < 0 ? 'sig' : 'ant')
  }

  const alternarPantalla = async () => {
    if (!document.fullscreenElement) await caja.current?.requestFullscreen?.()
    else await document.exitFullscreen()
  }
  useEffect(() => {
    const f = () => setPantalla(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', f)
    return () => document.removeEventListener('fullscreenchange', f)
  }, [])

  // Qué se ve debajo mientras gira la hoja
  let baseIzq: ReactNode = nodo(izq(pos))
  let baseDer: ReactNode = nodo(der(pos))
  if (giro?.dir === 'sig') baseDer = nodo(der(pos + 1))
  if (giro?.dir === 'ant') {
    if (ancho) baseIzq = nodo(izq(pos - 1))
    else baseDer = nodo(der(pos))
  }

  const tituloActual = ancho
    ? [izq(pos), der(pos)].filter((i) => i >= 0 && i < total).map((i) => PAGINAS[i].titulo).join(' · ')
    : PAGINAS[pos]?.titulo

  const esPortada = ancho && pos === 0
  const esFinal = ancho && pos === pliegos - 1

  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(80%_60%_at_50%_0%,#1f2870,#0a1033_70%)] pt-28 pb-16 sm:pt-32">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <p className="font-script text-3xl sm:text-4xl text-sol -rotate-2">Revista oficial</p>
        <h1 className="font-display font-black uppercase text-4xl sm:text-6xl tracking-tight">Taxifer {FERIA.anio}</h1>
        <p className="mt-3 text-white/70">Toca las flechas, desliza con el dedo o usa el teclado ← →</p>
      </div>

      <div ref={caja} className={`relative mx-auto mt-10 flex flex-col items-center justify-center px-4 ${pantalla ? 'h-full bg-noche py-6' : ''}`}>
        <div
          className="relative select-none touch-pan-y [perspective:2600px]"
          style={{
            width: ancho ? (pantalla ? 'min(96vw, (100svh - 190px) * 1.5)' : 'min(100%, 1040px, (100svh - 200px) * 1.5)') : 'min(100%, 460px, (100svh - 250px) * 0.75)',
            aspectRatio: ancho ? '1.5 / 1' : '3 / 4',
          }}
          onPointerDown={onDown}
          onPointerUp={onUp}
        >
          {/* sombra del libro */}
          <div
            className="absolute -bottom-6 h-10 rounded-[50%] bg-black/50 blur-xl transition-all duration-700"
            style={{ left: esPortada ? '52%' : esFinal ? '2%' : '4%', right: esPortada ? '2%' : esFinal ? '52%' : '4%' }}
          />

          {/* páginas base */}
          {ancho ? (
            <>
              <div className={`absolute inset-y-0 left-0 w-1/2 transition-opacity ${baseIzq ? '' : 'opacity-0'}`}>{baseIzq && <Cara lado="izq">{baseIzq}</Cara>}</div>
              <div className={`absolute inset-y-0 right-0 w-1/2 transition-opacity ${baseDer ? '' : 'opacity-0'}`}>{baseDer && <Cara lado="der">{baseDer}</Cara>}</div>
              {!esPortada && !esFinal && <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-black/30" />}
            </>
          ) : (
            <div className="absolute inset-0 rounded-r-xl overflow-hidden shadow-2xl">{baseDer && <Cara lado="der">{baseDer}</Cara>}</div>
          )}

          {/* hoja que gira */}
          {giro && (
            <div
              className="absolute inset-y-0 [transform-style:preserve-3d]"
              style={{
                width: ancho ? '50%' : '100%',
                left: ancho && giro.dir === 'sig' ? '50%' : 0,
                transformOrigin: giro.dir === 'sig' ? 'left center' : ancho ? 'right center' : 'left center',
                animation: `${giro.dir === 'sig' ? 'hoja-sig' : ancho ? 'hoja-ant' : 'hoja-ant-1'} ${DUR}ms cubic-bezier(0.45, 0.05, 0.3, 1) forwards`,
              }}
            >
              <div className="absolute inset-0 [backface-visibility:hidden]">
                <Cara lado={giro.dir === 'sig' ? 'der' : ancho ? 'izq' : 'der'}>{giro.frente}</Cara>
                <div className="absolute inset-0 bg-gradient-to-r from-black/0 via-black/0 to-black/30" style={{ animation: `sombra-hoja ${DUR}ms ease forwards` }} />
              </div>
              {giro.reverso && (
                <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <Cara lado={giro.dir === 'sig' ? 'izq' : 'der'}>{giro.reverso}</Cara>
                </div>
              )}
            </div>
          )}
        </div>

        {/* controles */}
        <div className="mt-10 flex w-full max-w-xl items-center justify-between gap-4">
          <button onClick={() => ir('ant')} disabled={pos === 0} className="grid h-14 w-14 place-items-center rounded-full bg-white text-noche shadow-[0_5px_0_#ff2d87] transition-transform active:translate-y-1 disabled:opacity-30" aria-label="Página anterior">
            <ChevronLeft size={28} />
          </button>
          <div className="text-center min-w-0">
            <p className="truncate font-display font-black">{tituloActual}</p>
            <p className="text-sm text-white/60">{pos + 1} / {pliegos}</p>
          </div>
          <button onClick={() => ir('sig')} disabled={pos === pliegos - 1} className="grid h-14 w-14 place-items-center rounded-full bg-sol text-noche shadow-[0_5px_0_#c98a00] transition-transform active:translate-y-1 disabled:opacity-30" aria-label="Página siguiente">
            <ChevronRight size={28} />
          </button>
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-1.5 max-w-xl">
          {Array.from({ length: pliegos }, (_, i) => (
            <button key={i} onClick={() => !giro && setPos(i)} aria-label={`Ir a ${i + 1}`} className={`h-2.5 rounded-full transition-all ${i === pos ? 'w-8 bg-sol' : 'w-2.5 bg-white/25 hover:bg-white/50'}`} />
          ))}
        </div>
        <button onClick={alternarPantalla} className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-bold hover:bg-white/20">
          {pantalla ? <Minimize2 size={16} /> : <Maximize2 size={16} />} {pantalla ? 'Salir de pantalla completa' : 'Pantalla completa'}
        </button>
      </div>

      <style>{`
        @keyframes hoja-sig { from { transform: rotateY(0deg); } to { transform: rotateY(-180deg); } }
        @keyframes hoja-ant { from { transform: rotateY(0deg); } to { transform: rotateY(180deg); } }
        @keyframes hoja-ant-1 { from { transform: rotateY(-100deg); opacity: 0.2; } to { transform: rotateY(0deg); opacity: 1; } }
        @keyframes sombra-hoja { from { opacity: 0; } 50% { opacity: 1; } to { opacity: 0; } }
      `}</style>
    </div>
  )
}
