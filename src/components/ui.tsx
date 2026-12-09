import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { FERIA } from '../data/feria'

/* ---------- Revelar al hacer scroll ---------- */
export function Revelar({ children, delay = 0, className = '', as: Tag = 'div' }: { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'section' | 'li' | 'article' }) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('visible')
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    // @ts-expect-error ref genérico
    <Tag ref={ref} className={`revelar ${className}`} style={{ '--delay': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  )
}

/* ---------- Inclinación 3D que sigue al puntero ---------- */
export function Inclinar({ children, className = '', fuerza = 14 }: { children: ReactNode; className?: string; fuerza?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(1100px) rotateX(${(-y * fuerza).toFixed(2)}deg) rotateY(${(x * fuerza).toFixed(2)}deg)`
      })
    }
    const salir = () => (el.style.transform = 'perspective(1100px) rotateX(0) rotateY(0)')
    window.addEventListener('pointermove', mover)
    document.addEventListener('pointerleave', salir)
    return () => {
      window.removeEventListener('pointermove', mover)
      document.removeEventListener('pointerleave', salir)
    }
  }, [fuerza])
  return (
    <div ref={ref} className={className} style={{ transition: 'transform 0.25s ease-out', transformStyle: 'preserve-3d' }}>
      {children}
    </div>
  )
}

/* ---------- Cuenta regresiva ---------- */
export function CuentaRegresiva({ compacta = false }: { compacta?: boolean }) {
  const meta = useMemo(() => new Date(FERIA.inicio).getTime(), [])
  const [ahora, setAhora] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const resta = Math.max(0, meta - ahora)
  if (resta === 0) {
    return <p className="font-script text-4xl text-sol">¡Estamos de feria!</p>
  }
  const partes = [
    ['Días', Math.floor(resta / 864e5)],
    ['Horas', Math.floor(resta / 36e5) % 24],
    ['Min', Math.floor(resta / 6e4) % 60],
    ['Seg', Math.floor(resta / 1e3) % 60],
  ] as const
  const colores = ['bg-fucsia', 'bg-naranja', 'bg-sol text-noche', 'bg-turquesa text-noche']
  return (
    <div className="flex justify-center gap-2 sm:gap-4" role="timer" aria-live="off">
      {partes.map(([k, v], i) => (
        <div key={k} className={`${colores[i]} ${compacta ? 'w-16 py-2' : 'w-[4.6rem] sm:w-24 py-3 sm:py-4'} rounded-2xl text-center shadow-[0_6px_0_rgba(0,0,0,0.35)] -rotate-2 odd:rotate-2`}>
          <div className={`font-display font-black tabular-nums leading-none ${compacta ? 'text-2xl' : 'text-3xl sm:text-5xl'}`}>{String(v).padStart(2, '0')}</div>
          <div className="mt-1 text-[0.65rem] sm:text-xs font-bold uppercase tracking-[0.2em] opacity-90">{k}</div>
        </div>
      ))}
    </div>
  )
}

/* ---------- Papel picado ---------- */
const COLORES = ['#ff2d87', '#ff7a1a', '#ffc93c', '#00c2b2', '#2e7bff', '#7b3ff2']

function Banderita({ color, variante }: { color: string; variante: number }) {
  return (
    <svg viewBox="0 0 60 74" className="w-full h-full drop-shadow-[0_4px_4px_rgba(0,0,0,0.3)]">
      <mask id={`pp-${variante}`}>
        <path d="M0 0H60V64L54 74 48 64 42 74 36 64 30 74 24 64 18 74 12 64 6 74 0 64Z" fill="#fff" />
        {variante % 3 === 0 && (
          <g fill="#000">
            <circle cx="30" cy="30" r="9" />
            <path d="M30 8l4 8-4 4-4-4z M30 52l4-8-4-4-4 4z M8 30l8-4 4 4-4 4z M52 30l-8-4-4 4 4 4z" />
            <circle cx="12" cy="12" r="3" /><circle cx="48" cy="12" r="3" /><circle cx="12" cy="50" r="3" /><circle cx="48" cy="50" r="3" />
          </g>
        )}
        {variante % 3 === 1 && (
          <g fill="#000">
            <path d="M30 14 L44 34 L30 54 L16 34Z" />
            <path d="M10 10h6v6h-6z M44 10h6v6h-6z M10 52h6v6h-6z M44 52h6v6h-6z" />
          </g>
        )}
        {variante % 3 === 2 && (
          <g fill="#000">
            <path d="M30 14c6 8 14 10 14 18a14 14 0 0 1-28 0c0-8 8-10 14-18z" />
            <circle cx="30" cy="56" r="3" /><circle cx="14" cy="14" r="3" /><circle cx="46" cy="14" r="3" />
          </g>
        )}
      </mask>
      <rect width="60" height="74" fill={color} mask={`url(#pp-${variante})`} />
    </svg>
  )
}

export function PapelPicado({ cantidad = 14, className = '' }: { cantidad?: number; className?: string }) {
  return (
    <div className={`pointer-events-none relative ${className}`} aria-hidden>
      <svg className="absolute inset-x-0 top-0 w-full h-6" preserveAspectRatio="none" viewBox="0 0 100 10">
        <path d="M0 2 Q50 9 100 2" stroke="#ffffff55" strokeWidth="0.4" fill="none" />
      </svg>
      <div className="flex justify-between px-1">
        {Array.from({ length: cantidad }, (_, i) => {
          const t = i / (cantidad - 1)
          const caida = Math.sin(t * Math.PI) * 18
          return (
            <div key={i} className="anim-mecer w-[6.5%] aspect-[60/74]" style={{ marginTop: caida, animationDelay: `${-i * 0.37}s`, animationDuration: `${3 + (i % 3) * 0.6}s` }}>
              <Banderita color={COLORES[i % COLORES.length]} variante={i} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- Confeti cayendo ---------- */
export function Confeti({ cantidad = 36 }: { cantidad?: number }) {
  const piezas = useMemo(() => {
    let s = 7
    const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    return Array.from({ length: cantidad }, (_, i) => ({
      left: r() * 100,
      delay: -r() * 14,
      dur: 9 + r() * 10,
      dx: `${(r() - 0.5) * 30}vw`,
      color: COLORES[i % COLORES.length],
      w: 6 + r() * 8,
      round: r() > 0.6,
    }))
  }, [cantidad])
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {piezas.map((p, i) => (
        <span
          key={i}
          className="absolute -top-8"
          style={{
            left: `${p.left}%`,
            width: p.w,
            height: p.round ? p.w : p.w * 1.8,
            borderRadius: p.round ? '50%' : 2,
            background: p.color,
            animation: `caer ${p.dur}s linear ${p.delay}s infinite`,
            '--dx': p.dx,
            opacity: 0.85,
          } as CSSProperties}
        />
      ))}
    </div>
  )
}

/* ---------- Marquesina ---------- */
export function Marquesina({ items, className = '' }: { items: string[]; className?: string }) {
  const fila = [...items, ...items]
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`}>
      <div className="inline-flex" style={{ animation: 'marquesina 30s linear infinite' }}>
        {fila.map((t, i) => (
          <span key={i} className="mx-6 inline-flex items-center gap-6 font-display font-black uppercase tracking-tight">
            {t}
            <span className="text-sol">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------- Título de sección ---------- */
export function TituloSeccion({ etiqueta, titulo, script, claro = false }: { etiqueta: string; titulo: string; script?: string; claro?: boolean }) {
  return (
    <div className="text-center mb-12">
      <span className={`inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] ${claro ? 'bg-noche text-sol' : 'bg-white/10 text-sol'}`}>{etiqueta}</span>
      <h2 className={`mt-4 font-display font-black text-4xl sm:text-6xl tracking-tight leading-[0.95] ${claro ? 'text-noche' : 'text-white'}`}>
        {titulo}
        {script && (
          <span className="block font-script font-normal text-fucsia text-5xl sm:text-7xl -rotate-3 mt-1">{script}</span>
        )}
      </h2>
    </div>
  )
}
