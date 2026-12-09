import { forwardRef } from 'react'

/**
 * Escudo de la Municipalidad de Taxisco en versión TRAZO (monolínea).
 * Reinterpreta los cuarteles del escudo oficial: café · jinete · maíz · ganado · playa.
 * Usa currentColor, así que toma el color del texto (blanco, café, dorado, etc.).
 */

const ESCUDO = 'M14 12 L186 12 C178 34 175 56 177 86 C180 136 168 180 100 226 C32 180 20 136 23 86 C25 56 22 34 14 12 Z'

export function EscudoTrazoIcono({ grosor = 3 }: { grosor?: number }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round">
      {/* contorno doble */}
      <path d={ESCUDO} strokeWidth={grosor * 1.6} />
      <path d={ESCUDO} transform="translate(100 119) scale(0.9) translate(-100 -119)" />

      {/* divisiones */}
      <line x1="30" y1="78" x2="170" y2="78" />
      <line x1="30" y1="134" x2="170" y2="134" />
      <line x1="76" y1="78" x2="76" y2="134" />
      <line x1="124" y1="78" x2="124" y2="134" />

      {/* CAFÉ: rama con hojas y cerezas */}
      <path d="M36 66 C70 58 110 46 160 26" />
      <path d="M64 58 C60 44 70 36 82 36 C80 48 74 56 64 58 Z" />
      <path d="M118 42 C120 28 132 22 144 26 C138 38 130 44 118 42 Z" />
      <path d="M140 34 C148 44 150 54 142 62 C136 52 136 42 140 34 Z" />
      {[
        [88, 58], [97, 52], [96, 63], [106, 58], [50, 58], [58, 67],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="5" />
      ))}

      {/* JINETE a caballo */}
      <g transform="translate(31 82)">
        <path d="M7 31 C7 27 10 25 15 25 L27 25 C30 25 32 22 34 17 L36 12 C37 10 39 10 40 11 L44 17 C45 19 43 20 41 19 L38 17 C37 22 36 28 34 31 C33 34 30 36 27 36 L13 36 C9 36 7 34 7 31 Z" />
        <path d="M37 11 L36 7 L39 10" />
        <path d="M34 18 Q31 15 34 11" />
        <path d="M31 35 L33 42 L32 49 M27 36 L28 49 M13 36 L11 42 L13 49 M17 36 L17 49" />
        <path d="M7 29 Q2 30 2 41" />
        <path d="M20 25 L21 15" />
        <circle cx="21" cy="11.5" r="2.6" />
        <path d="M15.5 8.5 L26.5 8.5 M18.5 8.5 L19.5 5 L22.5 5 L23.5 8.5" />
        <path d="M20 25 L23.5 31" />
        <path d="M21 18 L30 21" />
      </g>

      {/* MAÍZ */}
      <g transform="translate(78 82)">
        <path d="M22 50 L22 6" />
        <path d="M22 42 Q10 36 6 24" />
        <path d="M22 34 Q34 28 40 16" />
        <path d="M22 24 Q12 18 11 6" />
        <ellipse cx="29" cy="30" rx="4" ry="9" transform="rotate(20 29 30)" />
      </g>

      {/* GANADO (cabeza de toro) */}
      <g transform="translate(127 84)">
        <path d="M11 16 Q3 10 5 2" />
        <path d="M33 16 Q41 10 39 2" />
        <path d="M11 15 L33 15 L29 38 Q22 44 15 38 Z" />
        <path d="M11 17 L4 20 L10 23 M33 17 L40 20 L34 23" />
        <circle cx="16" cy="23" r="1.4" fill="currentColor" />
        <circle cx="28" cy="23" r="1.4" fill="currentColor" />
        <circle cx="19" cy="36" r="1.2" fill="currentColor" />
        <circle cx="25" cy="36" r="1.2" fill="currentColor" />
      </g>

      {/* PLAYA: sol, mar y palmera */}
      <path d="M84 166 A16 16 0 0 1 116 166" />
      <line x1="100" y1="140" x2="100" y2="145" />
      <line x1="80" y1="149" x2="83" y2="153" />
      <line x1="120" y1="149" x2="117" y2="153" />
      <line x1="40" y1="166" x2="160" y2="166" />
      <path d="M50 176 Q60 171 70 176 T90 176 T110 176 T130 176 T150 176" />
      <path d="M66 190 Q76 185 86 190 T106 190 T126 190 T136 190" />
      <path d="M142 166 Q140 156 146 148" />
      <path d="M146 148 Q137 144 130 150 M146 148 Q155 143 161 149 M146 148 Q143 140 136 139 M146 148 Q151 140 158 140" />
    </g>
  )
}

type Props = { className?: string; orientacion?: 'horizontal' | 'vertical'; color?: string }

/** Escudo + nombre, estilo firma institucional */
const EscudoTrazo = forwardRef<SVGSVGElement, Props>(function EscudoTrazo({ className, orientacion = 'horizontal', color = 'currentColor' }, ref) {
  if (orientacion === 'vertical') {
    return (
      <svg ref={ref} viewBox="0 0 300 340" className={className} style={{ color }} role="img" aria-label="Municipalidad de Taxisco, Santa Rosa" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(60 0) scale(0.9)">
          <EscudoTrazoIcono />
        </g>
        <g fill="currentColor" textAnchor="middle">
          <text x="150" y="252" fontFamily="'Unbounded', sans-serif" fontWeight="400" fontSize="15" letterSpacing="4">MUNICIPALIDAD DE</text>
          <text x="150" y="294" fontFamily="'Unbounded', sans-serif" fontWeight="900" fontSize="40" letterSpacing="2">TAXISCO</text>
          <text x="150" y="322" fontFamily="'Unbounded', sans-serif" fontWeight="400" fontSize="14" letterSpacing="6">SANTA ROSA</text>
        </g>
      </svg>
    )
  }
  return (
    <svg ref={ref} viewBox="0 0 600 240" className={className} style={{ color }} role="img" aria-label="Municipalidad de Taxisco, Santa Rosa" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(4 4)">
        <EscudoTrazoIcono />
      </g>
      <line x1="226" y1="60" x2="226" y2="180" stroke="currentColor" strokeWidth="2.5" />
      <g fill="currentColor">
        <text x="252" y="98" fontFamily="'Unbounded', sans-serif" fontWeight="400" fontSize="20" letterSpacing="4">MUNICIPALIDAD DE</text>
        <text x="250" y="150" fontFamily="'Unbounded', sans-serif" fontWeight="900" fontSize="47" letterSpacing="1">TAXISCO</text>
        <text x="252" y="182" fontFamily="'Unbounded', sans-serif" fontWeight="400" fontSize="18" letterSpacing="8">SANTA ROSA</text>
      </g>
    </svg>
  )
})

export default EscudoTrazo
