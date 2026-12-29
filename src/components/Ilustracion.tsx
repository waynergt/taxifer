import type { ReactNode } from 'react'
import { IglesiaTrazo } from './logos/Iglesia'
import type { DatosPost } from '../data/publicidad'

/* ============ ILUSTRACIONES EN TRAZO ============ */
export function Ilustracion({ categoria, color }: { categoria: DatosPost['categoria']; color: string }) {
  const p = { fill: 'none', stroke: color, strokeWidth: 5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  let arte: ReactNode
  switch (categoria) {
    case 'fe':
    case 'general':
      return (
        <svg viewBox="-220 -390 440 420" style={{ width: '84%', height: '84%', color }}>
          <IglesiaTrazo grosor={6} />
        </svg>
      )
    case 'hipico': {
      const clavos: [number, number, number][] = [[57, 62, -8], [56, 92, 0], [64, 120, 22], [143, 62, 8], [144, 92, 0], [136, 120, -22]]
      arte = (
        <g {...p}>
          {/* herradura: contorno exterior + interior con talones abiertos */}
          <path d="M52 30 C36 70 36 122 58 148 C78 172 122 172 142 148 C164 122 164 70 148 30 L126 30 C138 70 138 112 126 130 C114 146 86 146 74 130 C62 112 62 70 74 30 Z" />
          {/* talones */}
          <path d="M48 30 H78 M122 30 H152" strokeWidth="7" />
          {/* ranura */}
          <path d="M63 40 C52 76 52 116 67 138 C84 160 116 160 133 138 C148 116 148 76 137 40" strokeWidth="2.5" />
          {clavos.map(([x, y, a]) => (
            <rect key={`${x}-${y}`} x={x - 3} y={y - 7} width="6" height="14" rx="2" fill={color} strokeWidth="0" transform={`rotate(${a} ${x} ${y})`} />
          ))}
          <path d="M100 172 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" fill={color} strokeWidth="2" />
          <path d="M30 150 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z M170 150 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill={color} strokeWidth="2" />
        </g>
      )
      break
    }
    case 'cultura':
      arte = (
        <g {...p}>
          <path d="M30 140 L40 62 L72 104 L100 44 L128 104 L160 62 L170 140 Z" />
          <rect x="30" y="140" width="140" height="22" rx="4" />
          {[40, 100, 160].map((x, i) => (
            <circle key={x} cx={x} cy={[56, 36, 56][i]} r="7" />
          ))}
          <path d="M92 118 L100 106 L108 118 L100 130 Z M56 122 L62 114 L68 122 L62 130 Z M132 122 L138 114 L144 122 L138 130 Z" />
          {[50, 70, 90, 110, 130, 150].map((x) => (
            <circle key={x} cx={x} cy="151" r="3" fill={color} />
          ))}
        </g>
      )
      break
    case 'deporte':
      arte = (
        <g {...p}>
          <path d="M62 34 H138 V78 Q138 122 100 126 Q62 122 62 78 Z" />
          <path d="M62 48 Q34 48 36 70 Q38 92 64 96 M138 48 Q166 48 164 70 Q162 92 136 96" />
          <path d="M100 126 V146 M80 146 H120 V160 H80 Z M70 160 H130 V172 H70 Z" />
          <path d="M100 56 l5 10 11 2 -8 8 2 11 -10 -5 -10 5 2 -11 -8 -8 11 -2z" fill={color} strokeWidth="2" />
        </g>
      )
      break
    case 'musica':
      arte = (
        <g {...p}>
          <rect x="78" y="24" width="44" height="76" rx="22" />
          {[40, 52, 64, 76].map((y) => (
            <line key={y} x1="84" y1={y} x2="116" y2={y} strokeWidth="2.5" />
          ))}
          <path d="M62 78 Q62 122 100 122 Q138 122 138 78 M100 122 V152 M76 152 H124" />
          <path d="M30 60 V30 L52 24 V54 M30 60 a7 6 0 1 1 -1 -1 M52 54 a7 6 0 1 1 -1 -1" />
          <path d="M160 96 V70 L176 66 M160 96 a7 6 0 1 1 -1 -1" />
        </g>
      )
      break
    default:
      arte = (
        <g {...p}>
          <path d="M100 160 C40 120 30 90 40 66 C52 38 88 40 100 66 C112 40 148 38 160 66 C170 90 160 120 100 160 Z" />
          <path d="M70 80 Q80 70 92 76" strokeWidth="3" />
        </g>
      )
  }
  return (
    <svg viewBox="0 0 200 200" style={{ width: '74%', height: '74%' }}>
      {arte}
    </svg>
  )
}
