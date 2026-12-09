import { forwardRef, useId } from 'react'

/**
 * VERSIÓN 2 · "RUEDA DE CHICAGO"
 * Evoluciona el logo 2026 (TAXI / FER apilado + rueda) a un bloque tipográfico
 * moderno con degradado de atardecer de Monterrico y extrusión 3D profunda.
 */
type Props = { className?: string; girar?: boolean }

const CABINAS = ['#ff2d87', '#ff7a1a', '#ffc93c', '#00c2b2', '#2e7bff', '#7b3ff2']

const LogoRueda = forwardRef<SVGSVGElement, Props>(function LogoRueda({ className, girar = false }, ref) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (s: string) => `${uid}-${s}`
  const cx = 320
  const cy = 300
  const R = 262
  const capas = 16

  return (
    <svg ref={ref} viewBox="0 0 640 640" className={className} role="img" aria-label="Taxifer 2027" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id('sol')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe27a" />
          <stop offset="0.45" stopColor="#ff9a2e" />
          <stop offset="1" stopColor="#ff2d87" />
        </linearGradient>
        <linearGradient id={id('ext')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7b3ff2" />
          <stop offset="1" stopColor="#1f2870" />
        </linearGradient>
        <linearGradient id={id('brillo')} x1="0" y1="0" x2="0" y2="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(1 640)">
          <stop offset="0.27" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.36" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.53" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="0.62" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id('halo')}>
          <stop offset="0" stopColor="#ffc93c" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffc93c" stopOpacity="0" />
        </radialGradient>
        <g id={id('txt')} fontFamily="'Unbounded', sans-serif" fontWeight="900" textAnchor="middle">
          <text x="320" y="318" fontSize="172" letterSpacing="-6">TAXI</text>
          <text x="320" y="486" fontSize="172" letterSpacing="-4">FER</text>
        </g>
      </defs>

      <circle cx={cx} cy={cy} r="230" fill={`url(#${id('halo')})`} />

      {/* Patas */}
      <g stroke="#2e7bff" strokeWidth="10" strokeLinecap="round" opacity="0.9">
        <line x1={cx} y1={cy} x2="150" y2="630" />
        <line x1={cx} y1={cy} x2="490" y2="630" />
      </g>

      {/* Rueda */}
      <g className={girar ? 'anim-girar' : undefined} style={girar ? { transformOrigin: `${cx}px ${cy}px`, transformBox: 'view-box' } : undefined}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#2e7bff" strokeWidth="8" />
        <circle cx={cx} cy={cy} r={R - 26} fill="none" stroke="#2e7bff" strokeWidth="3" strokeDasharray="2 10" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2
          const x = cx + Math.cos(a) * R
          const y = cy + Math.sin(a) * R
          return (
            <g key={i}>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke="#2e7bff" strokeWidth="3" opacity="0.8" />
              <circle cx={x} cy={y} r="21" fill={CABINAS[i % 6]} stroke="#0a1033" strokeWidth="5" />
              <circle cx={x} cy={y} r="7" fill="#ffffff" opacity="0.85" />
            </g>
          )
        })}
        <circle cx={cx} cy={cy} r="18" fill="#ffc93c" stroke="#0a1033" strokeWidth="5" />
      </g>

      {/* Tipografía 3D */}
      <use href={`#${id('txt')}`} fill="#000" opacity="0.35" transform={`translate(${capas + 6} ${capas + 10})`} />
      {Array.from({ length: capas }, (_, i) => capas - i).map((i) => (
        <use key={i} href={`#${id('txt')}`} fill={`url(#${id('ext')})`} stroke={`url(#${id('ext')})`} strokeWidth="10" strokeLinejoin="round" transform={`translate(${i * 0.6} ${i})`} />
      ))}
      <use href={`#${id('txt')}`} fill="#0a1033" stroke="#0a1033" strokeWidth="12" strokeLinejoin="round" />
      <use href={`#${id('txt')}`} fill={`url(#${id('sol')})`} />
      <use href={`#${id('txt')}`} fill={`url(#${id('brillo')})`} />

      {/* 2027 en script */}
      <g transform="rotate(-10 470 572)">
        <text x="470" y="596" textAnchor="middle" fontFamily="'Kaushan Script', cursive" fontSize="92" fill="#0a1033" stroke="#0a1033" strokeWidth="20" strokeLinejoin="round">2027</text>
        <text x="470" y="596" textAnchor="middle" fontFamily="'Kaushan Script', cursive" fontSize="92" fill="#ff2d87" stroke="#ffffff" strokeWidth="6" strokeLinejoin="round" paintOrder="stroke">2027</text>
      </g>
    </svg>
  )
})

export default LogoRueda
