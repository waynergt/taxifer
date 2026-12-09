import { forwardRef, type CSSProperties, type ReactNode } from 'react'
import EscudoTrazo from './logos/EscudoTrazo'
import LogoSticker from './logos/LogoSticker'
import { IglesiaTrazo } from './logos/Iglesia'
import { FORMATOS, PIE_INSTITUCIONAL, type DatosPost, type Formato } from '../data/publicidad'

/* ============ PALETAS DE PUBLICIDAD ============ */
const PAL = {
  claro: { fondo: '#F6EEE2', texto: '#3E2616', oro: '#B98A3E', banda: '#3E2616', bandaTxt: '#FFF6EA', escudo: '#3E2616', suave: '#E9DCC8' },
  noche: { fondo: '#0B0F2E', texto: '#FFF6EA', oro: '#E8C27A', banda: '#E8C27A', bandaTxt: '#0B0F2E', escudo: '#FFF6EA', suave: '#1C2052' },
}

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

/* ============ PIEZA ============ */
type Props = { datos: DatosPost; formato: Formato; foto?: string }

const Poster = forwardRef<HTMLDivElement, Props>(function Poster({ datos, formato, foto }, ref) {
  const { w, h } = FORMATOS[formato]
  if (datos.estilo === 'candidata') return <Candidata ref={ref} datos={datos} w={w} h={h} foto={foto} />

  const c = PAL[datos.estilo]
  const largo = datos.titulo.length
  const tamTitulo = largo <= 12 ? 92 : largo <= 18 ? 76 : largo <= 24 ? 62 : 52
  const compacto = formato === 'cuadrado'
  const alto = formato === 'historia'
  const pad = 64

  const raiz: CSSProperties = {
    width: w,
    height: h,
    background:
      datos.estilo === 'noche'
        ? `radial-gradient(80% 55% at 50% 60%, #3a1a5e 0%, ${c.fondo} 70%)`
        : `radial-gradient(75% 55% at 50% 58%, #FFFBF4 0%, ${c.fondo} 70%)`,
    color: c.texto,
    padding: pad,
    paddingTop: alto ? 140 : pad,
    paddingBottom: alto ? 150 : pad,
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    fontFamily: "'Bricolage Grotesque Variable', sans-serif",
  }

  return (
    <div ref={ref} style={raiz}>
      {/* marco dorado */}
      <div style={{ position: 'absolute', inset: 28, border: `2px solid ${c.oro}`, borderRadius: 6, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 38, border: `1px solid ${c.oro}`, opacity: 0.5, borderRadius: 4, pointerEvents: 'none' }} />

      {/* encabezado institucional */}
      <div style={{ width: compacto ? 270 : 330 }}>
        <EscudoTrazo className="block w-full h-auto" color={c.escudo} />
      </div>
      <div style={{ marginTop: compacto ? 6 : 14, fontFamily: "'Unbounded', sans-serif", fontSize: 17, letterSpacing: '0.38em', color: c.oro, textTransform: 'uppercase' }}>
        — Feria titular · Taxifer 2027 —
      </div>

      {/* títulos */}
      {datos.ante && (
        <div style={{ marginTop: compacto ? 8 : 22, fontFamily: "'Fraunces Variable', serif", fontStyle: 'italic', fontSize: compacto ? 40 : 50, lineHeight: 1, color: c.texto, textAlign: 'center' }}>
          {datos.ante}
        </div>
      )}
      <div
        style={{
          marginTop: 14,
          background: c.banda,
          color: c.bandaTxt,
          padding: '12px 44px 16px',
          borderRadius: 14,
          fontFamily: "'Fraunces Variable', serif",
          fontWeight: 800,
          fontSize: compacto ? tamTitulo * 0.82 : tamTitulo,
          lineHeight: 1.02,
          textTransform: 'uppercase',
          textAlign: 'center',
          letterSpacing: '0.01em',
          maxWidth: w - pad * 2 - 40,
          boxShadow: `0 10px 0 ${c.oro}55`,
        }}
      >
        {datos.titulo}
      </div>

      {/* fecha y lugar */}
      <div style={{ marginTop: compacto ? 18 : 30, display: 'flex', alignItems: 'center', gap: 34 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {datos.dia && <span style={{ fontFamily: "'Fraunces Variable', serif", fontWeight: 900, fontSize: compacto ? 96 : 128, lineHeight: 0.8, color: c.texto }}>{datos.dia}</span>}
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.05 }}>
            <b style={{ fontSize: 32, fontWeight: 700 }}>{datos.diaSemana}</b>
            <i style={{ fontFamily: "'Fraunces Variable', serif", fontSize: 32, color: c.oro }}>{datos.mes}</i>
          </span>
        </div>
        <div style={{ width: 2, alignSelf: 'stretch', background: c.oro, opacity: 0.7 }} />
        <div style={{ maxWidth: 380 }}>
          <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 15, letterSpacing: '0.3em', color: c.oro }}>LUGAR</div>
          <div style={{ fontWeight: 700, fontSize: 28, lineHeight: 1.15, textTransform: 'uppercase' }}>{datos.lugar}</div>
        </div>
      </div>

      {/* arco: foto o ilustración */}
      <div style={{ position: 'relative', flex: 1, width: compacto ? '62%' : '78%', marginTop: compacto ? 20 : 34, minHeight: 120 }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '999px 999px 18px 18px',
            border: `3px solid ${c.oro}`,
            overflow: 'hidden',
            background: datos.estilo === 'noche' ? 'radial-gradient(circle at 50% 45%, #ffffff18, transparent 65%)' : 'radial-gradient(circle at 50% 45%, #ffffff, transparent 70%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {foto ? <img src={foto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Ilustracion categoria={datos.categoria} color={c.oro} />}
        </div>
        <div style={{ position: 'absolute', inset: -12, borderRadius: '999px 999px 24px 24px', border: `1px solid ${c.oro}`, opacity: 0.55, pointerEvents: 'none' }} />
        {/* hora */}
        <div
          style={{
            position: 'absolute',
            right: -30,
            bottom: 34,
            background: c.banda,
            color: c.bandaTxt,
            padding: '14px 26px',
            borderRadius: 14,
            fontFamily: "'Unbounded', sans-serif",
            fontWeight: 700,
            fontSize: 30,
            boxShadow: '0 10px 24px rgba(0,0,0,0.25)',
          }}
        >
          {datos.hora}
        </div>
      </div>

      {/* pie */}
      <div style={{ marginTop: compacto ? 16 : 30, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ height: compacto ? 110 : alto ? 210 : 150 }}>
          <LogoSticker className="block h-full w-auto" capas={10} rayos={false} />
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: '0.12em' }}>{PIE_INSTITUCIONAL.toUpperCase()}</div>
          <div style={{ fontSize: 18, opacity: 0.7, marginTop: 4 }}>Organiza: Municipalidad de Taxisco</div>
        </div>
      </div>

      {/* franja de marca */}
      <div className="franja" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 12 }} />
    </div>
  )
})

/* ============ CANDIDATA (estilo portada de revista) ============ */
const Candidata = forwardRef<HTMLDivElement, { datos: DatosPost; w: number; h: number; foto?: string }>(function Candidata({ datos, w, h, foto }, ref) {
  const vino = '#4E0D1B'
  const crema = '#F3E6D8'
  const oro = '#E2BE7E'
  const nombre = (datos.nombre ?? '').toUpperCase()
  const tam = Math.min(300, Math.floor((w - 80) / Math.max(4, nombre.length) / 0.84))
  return (
    <div ref={ref} style={{ width: w, height: h, background: `radial-gradient(70% 60% at 50% 45%, #7a1a30, ${vino} 75%)`, position: 'relative', overflow: 'hidden', color: crema, fontFamily: "'Bricolage Grotesque Variable', sans-serif" }}>
      {foto ? (
        <img src={foto} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <div style={{ position: 'absolute', left: '22%', right: '22%', top: '24%', bottom: 0, borderRadius: '999px 999px 0 0', background: 'linear-gradient(#ffffff14, #ffffff05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, opacity: 0.8, textAlign: 'center', padding: 40 }}>
          Sube la foto de la candidata
        </div>
      )}
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${vino}cc 0%, transparent 28%, transparent 55%, ${vino}f2 88%)` }} />
      {/* nombre gigante */}
      <div style={{ position: 'absolute', top: h * 0.13, left: 0, right: 0, textAlign: 'center', fontFamily: "'Fraunces Variable', serif", fontWeight: 900, fontSize: tam, lineHeight: 0.85, letterSpacing: '-0.02em', color: '#C23A55', mixBlendMode: 'screen', opacity: 0.85 }}>
        {nombre}
      </div>
      <div style={{ position: 'absolute', top: h * 0.13 + tam * 0.9, right: 60, fontFamily: "'Unbounded', sans-serif", fontSize: 24, letterSpacing: '0.35em' }}>{(datos.apellido ?? '').toUpperCase()}</div>
      {/* escudo */}
      <div style={{ position: 'absolute', top: 44, left: '50%', marginLeft: -110, width: 220 }}>
        <EscudoTrazo className="block w-full h-auto" color={crema} />
      </div>
      {/* texto lateral */}
      <div style={{ position: 'absolute', right: 60, top: h * 0.5, width: 300, textAlign: 'right', fontSize: 17, lineHeight: 1.45, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        {datos.nota}
        <div style={{ height: 3, background: crema, marginTop: 14, marginLeft: 60 }} />
      </div>
      {/* firma */}
      <div style={{ position: 'absolute', left: 60, bottom: 70 }}>
        <div style={{ fontFamily: "'Fraunces Variable', serif", fontStyle: 'italic', fontSize: 40 }}>{datos.ante}</div>
        <div style={{ fontFamily: "'Fraunces Variable', serif", fontWeight: 900, fontSize: 112, lineHeight: 0.85 }}>REINA</div>
        <div style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 700, fontSize: 26, letterSpacing: '0.3em', color: oro, marginTop: 10 }}>TAXIFER 2027</div>
      </div>
      <div style={{ position: 'absolute', right: 60, bottom: 70, textAlign: 'right' }}>
        <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 16, letterSpacing: '0.3em', color: oro }}>CORONACIÓN</div>
        <div style={{ fontFamily: "'Fraunces Variable', serif", fontWeight: 800, fontSize: 40 }}>{datos.dia} {datos.mes}</div>
        <div style={{ fontSize: 20, opacity: 0.85 }}>{datos.hora} · {datos.lugar}</div>
      </div>
      <div className="franja" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 10 }} />
    </div>
  )
})

export default Poster
