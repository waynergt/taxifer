import { forwardRef, useId } from 'react'

/**
 * VERSIÓN 3 · "EMBLEMA DE TRADICIÓN"
 * Sello circular elegante: herradura (desfile hípico), serif italic de alto contraste,
 * franja de colores de tejido típico y listón 2027. Ideal para revista, gafetes y redes.
 */
type Props = { className?: string; girarAro?: boolean }

const FRANJA = ['#ff2d87', '#ff7a1a', '#ffc93c', '#00c2b2', '#2e7bff', '#7b3ff2']

const LogoEmblema = forwardRef<SVGSVGElement, Props>(function LogoEmblema({ className, girarAro = false }, ref) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (s: string) => `${uid}-${s}`

  return (
    <svg ref={ref} viewBox="0 0 640 640" className={className} role="img" aria-label="Taxifer 2027" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <path id={id('aro')} d="M320,320 m-258,0 a258,258 0 1,1 516,0 a258,258 0 1,1 -516,0" />
        <clipPath id={id('dentro')}>
          <circle cx="320" cy="320" r="214" />
        </clipPath>
        <linearGradient id={id('oro')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe27a" />
          <stop offset="1" stopColor="#ff9a2e" />
        </linearGradient>
      </defs>

      {/* sombra y aro exterior */}
      <circle cx="328" cy="332" r="306" fill="#000" opacity="0.25" />
      <circle cx="320" cy="320" r="306" fill="#0a1033" />
      <circle cx="320" cy="320" r="298" fill="none" stroke={`url(#${id('oro')})`} strokeWidth="4" />
      <circle cx="320" cy="320" r="222" fill="none" stroke={`url(#${id('oro')})`} strokeWidth="4" />

      <g className={girarAro ? 'anim-girar' : undefined} style={girarAro ? { transformOrigin: '320px 320px', transformBox: 'view-box', animationDuration: '80s' } : undefined}>
        <text fontFamily="'Unbounded', sans-serif" fontWeight="700" fontSize="27" letterSpacing="5.5" fill="#ffc93c">
          <textPath href={`#${id('aro')}`} startOffset="0" textLength="1605" lengthAdjust="spacing">
            FERIA TITULAR ✦ TAXISCO, SANTA ROSA ✦ GUATEMALA ✦ 11—16 ENERO ✦
          </textPath>
        </text>
      </g>

      {/* interior */}
      <circle cx="320" cy="320" r="214" fill="#fff6ea" />
      <g clipPath={`url(#${id('dentro')})`}>
        {/* rayos de sol suaves */}
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d="M320 320 L 312 40 L 328 40 Z" fill={FRANJA[i % 6]} opacity="0.13" transform={`rotate(${i * 15} 320 320)`} />
        ))}
        {/* franja de tejido típico */}
        {FRANJA.map((c, i) => (
          <rect key={c} x="90" y={300 + i * 11} width="460" height="11" fill={c} />
        ))}
      </g>

      {/* herradura */}
      <g transform="translate(320 150)">
        <path d="M-46 -44 L-46 -4 A46 46 0 0 0 46 -4 L46 -44" fill="none" stroke="#0a1033" strokeWidth="34" strokeLinecap="round" transform="translate(3 4)" opacity="0.25" />
        <path d="M-46 -44 L-46 -4 A46 46 0 0 0 46 -4 L46 -44" fill="none" stroke="#0a1033" strokeWidth="34" strokeLinecap="round" />
        <path d="M-46 -44 L-46 -4 A46 46 0 0 0 46 -4 L46 -44" fill="none" stroke={`url(#${id('oro')})`} strokeWidth="22" strokeLinecap="round" />
        {[-46, 46].flatMap((x) => [-30, -10].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.4" fill="#0a1033" />))}
        {[-0.6, 0, 0.6].map((t) => (
          <circle key={t} cx={Math.sin(t) * 46} cy={-4 + Math.cos(t) * 46} r="3.4" fill="#0a1033" />
        ))}
      </g>

      {/* Taxifer serif con sombra de color */}
      <g fontFamily="'Fraunces Variable', Georgia, serif" fontStyle="italic" fontWeight="900" fontSize="128" textAnchor="middle" letterSpacing="-3">
        <text x="328" y="318" fill="#ff2d87">Taxifer</text>
        <text x="324" y="314" fill="#7b3ff2" opacity="0.6">Taxifer</text>
        <text x="320" y="310" fill="#0a1033" stroke="#fff6ea" strokeWidth="6" paintOrder="stroke">Taxifer</text>
      </g>

      {/* listón 2027 */}
      <g transform="translate(320 432)">
        <path d="M-176 -8 L-132 -8 L-132 44 L-176 44 L-158 18 Z" fill="#c41f6b" />
        <path d="M176 -8 L132 -8 L132 44 L176 44 L158 18 Z" fill="#c41f6b" />
        <path d="M-140 -30 L140 -30 L140 30 L-140 30 Z" fill="#ff2d87" stroke="#0a1033" strokeWidth="6" strokeLinejoin="round" />
        <text x="0" y="17" textAnchor="middle" fontFamily="'Unbounded', sans-serif" fontWeight="900" fontSize="44" letterSpacing="6" fill="#ffffff">2027</text>
      </g>

      {/* estrellas */}
      <g fill="#ffc93c" stroke="#0a1033" strokeWidth="3" strokeLinejoin="round">
        <path d="M166 186 l7 17 17 7 -17 7 -7 17 -7 -17 -17 -7 17 -7z" />
        <path d="M474 186 l7 17 17 7 -17 7 -7 17 -7 -17 -17 -7 17 -7z" />
      </g>
    </svg>
  )
})

export default LogoEmblema
