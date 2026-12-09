import LogoSticker from '../components/logos/LogoSticker'
import EscudoTrazo from '../components/logos/EscudoTrazo'
import { FERIA } from '../data/feria'

/**
 * Imagen que aparece al pegar el link en WhatsApp, Facebook, X, etc. (1200×630).
 * Para regenerarla: `npm run dev` y abrir /og.html, o usar el comando del README.
 */
const W = 1200
const H = 630
const NOCHE = '#0A1033'
const COLORES = ['#ff2d87', '#ff7a1a', '#ffc93c', '#00c2b2', '#2e7bff', '#7b3ff2']
const unb = "'Unbounded', sans-serif"

function PapelPicado() {
  const n = 16
  const bw = W / n
  return (
    <svg viewBox={`0 0 ${W} 80`} width={W} height={80} style={{ position: 'absolute', top: 0, left: 0 }}>
      <path d={`M0 4 Q${W / 2} 30 ${W} 4`} stroke="#ffffff66" strokeWidth="2" fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const x = i * bw + 5
        const y = 4 + Math.sin(((i + 0.5) / n) * Math.PI) * 22
        const w = bw - 10
        const h = 46
        const dientes = Array.from({ length: 5 }, (_, k) => `L${x + w - (k * w) / 5 - w / 10} ${y + h + (k % 2 ? 0 : 7)}`).join(' ')
        return (
          <g key={i} transform={`rotate(${(i % 2 ? 1 : -1) * 3} ${x + w / 2} ${y})`}>
            <path d={`M${x} ${y} H${x + w} V${y + h} ${dientes} L${x} ${y + h} Z`} fill={COLORES[i % 6]} />
            <circle cx={x + w / 2} cy={y + h / 2} r={w / 6} fill="#00000030" />
          </g>
        )
      })}
    </svg>
  )
}

function Chip({ children, fondo, color = '#fff' }: { children: React.ReactNode; fondo: string; color?: string }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: fondo, color, fontFamily: unb, fontWeight: 700, fontSize: 21, padding: '11px 20px', borderRadius: 999, border: `4px solid ${NOCHE}`, boxShadow: `5px 6px 0 ${NOCHE}` }}>
      {children}
    </span>
  )
}

export default function TarjetaCompartir() {
  return (
    <div
      id="tarjeta"
      style={{
        width: W,
        height: H,
        position: 'relative',
        overflow: 'hidden',
        color: '#fff',
        fontFamily: "'Bricolage Grotesque Variable', sans-serif",
        background: 'radial-gradient(55% 75% at 26% 58%, #ff7a1a66, transparent 70%), radial-gradient(60% 70% at 100% 100%, #ff2d8755, transparent 70%), linear-gradient(135deg, #1a1050 0%, #0a1033 55%, #2a0f4a 100%)',
      }}
    >
      {/* rayos detrás del logo */}
      <div style={{ position: 'absolute', inset: -300, background: 'repeating-conic-gradient(from 0deg at 41.5% 52%, #ffffff12 0deg 5deg, transparent 5deg 15deg)' }} />
      {/* confeti */}
      {[[640, 120, 0], [1140, 170, 1], [1150, 470, 3], [560, 90, 4], [80, 560, 5], [30, 200, 2], [1010, 110, 0]].map(([x, y, c], i) => (
        <span key={i} style={{ position: 'absolute', left: x, top: y, width: 14, height: i % 2 ? 14 : 26, borderRadius: i % 3 ? 3 : '50%', background: COLORES[c], transform: `rotate(${i * 37}deg)`, opacity: 0.8 }} />
      ))}
      <PapelPicado />

      {/* logo */}
      <div style={{ position: 'absolute', left: 14, top: 78, width: 560, height: 520, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <LogoSticker className="block h-full w-auto" />
      </div>

      {/* texto */}
      <div style={{ position: 'absolute', left: 600, right: 52, top: 96, bottom: 50, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 210 }}>
            <EscudoTrazo className="block h-auto w-full" color="#ffffff" />
          </div>
        </div>

        <div style={{ marginTop: 18, fontFamily: unb, fontWeight: 700, fontSize: 19, letterSpacing: '0.16em', color: '#ffc93c' }}>FERIA TITULAR · SANTA ROSA</div>
        <div style={{ fontFamily: unb, fontWeight: 900, fontSize: 100, lineHeight: 0.95, marginTop: 8, textShadow: Array.from({ length: 7 }, (_, i) => `${i + 1}px ${i + 1}px 0 #ff2d87`).join(',') }}>
          9—16
        </div>
        <div style={{ fontFamily: unb, fontWeight: 900, fontSize: 44, lineHeight: 1.05, marginTop: 6 }}>DE ENERO 2027</div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 26 }}>
          <Chip fondo="#ff7a1a">🐎 Desfile hípico</Chip>
          <Chip fondo="#ffc93c" color={NOCHE}>🎤 15 ene · Hermanos Rosario</Chip>
        </div>

        <div style={{ marginTop: 'auto', fontFamily: "'Kaushan Script', cursive", fontSize: 34, color: '#fff', lineHeight: 1.1, textShadow: `2px 3px 0 ${NOCHE}` }}>{FERIA.lema}</div>
      </div>

      <div className="franja" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 12 }} />
    </div>
  )
}
