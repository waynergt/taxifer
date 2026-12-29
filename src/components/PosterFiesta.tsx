import { forwardRef, type CSSProperties } from 'react'
import EscudoTrazo from './logos/EscudoTrazo'
import LogoSticker from './logos/LogoSticker'
import { Ilustracion } from './Ilustracion'
import { FORMATOS, PIE_INSTITUCIONAL, type DatosPost, type Formato } from '../data/publicidad'

/**
 * PROPUESTA B · "FIESTA TAXIFER"
 * La publicidad nacida directamente de la marca: color por actividad, papel picado,
 * resplandor de sol, tipografía Unbounded con volumen 3D, fechas en forma de sticker
 * y el logo con la iglesia como firma. Alegre, colorida y fácil de leer de lejos.
 */

const NOCHE = '#0A1033'
const COLORES = ['#ff2d87', '#ff7a1a', '#ffc93c', '#00c2b2', '#2e7bff', '#7b3ff2']

const FONDOS: Record<DatosPost['categoria'], { a: string; b: string; acento: string; nombre: string }> = {
  general: { a: '#ff7a1a', b: '#7b3ff2', acento: '#ffc93c', nombre: 'Feria' },
  fe: { a: '#7b3ff2', b: '#241066', acento: '#ffc93c', nombre: 'Fe y tradición' },
  hipico: { a: '#ff8a1f', b: '#c92a3a', acento: '#ffc93c', nombre: 'Hípico' },
  musica: { a: '#2a1170', b: '#0a1033', acento: '#ff2d87', nombre: 'Música' },
  deporte: { a: '#00b3a4', b: '#1f4fd0', acento: '#ffc93c', nombre: 'Deportes' },
  cultura: { a: '#ff2d87', b: '#7b1fb8', acento: '#ffc93c', nombre: 'Cultura' },
  social: { a: '#2e7bff', b: '#1f2870', acento: '#00c2b2', nombre: 'Comunidad' },
}

/** sombra 3D para textos grandes */
function extrusion(px: number, color = NOCHE) {
  const capas = Array.from({ length: px }, (_, i) => `${i + 1}px ${i + 1}px 0 ${color}`)
  return [...capas, `${px + 6}px ${px + 10}px 24px rgba(0,0,0,0.35)`].join(',')
}

function Banderitas({ ancho }: { ancho: number }) {
  const n = 11
  const bw = ancho / n
  return (
    <svg viewBox={`0 0 ${ancho} 120`} width={ancho} height={120} style={{ position: 'absolute', top: 0, left: 0 }}>
      <path d={`M0 6 Q${ancho / 2} 46 ${ancho} 6`} stroke="#ffffff88" strokeWidth="3" fill="none" />
      {Array.from({ length: n }, (_, i) => {
        const x = i * bw + 6
        const y = 6 + Math.sin(((i + 0.5) / n) * Math.PI) * 34
        const w = bw - 12
        const hh = 74
        const dientes = Array.from({ length: 6 }, (_, k) => `L${x + w - (k * w) / 6 - w / 12} ${y + hh + (k % 2 ? 0 : 10)}`).join(' ')
        return (
          <g key={i} transform={`rotate(${(i % 2 ? 1 : -1) * 3} ${x + w / 2} ${y})`}>
            <path d={`M${x} ${y} H${x + w} V${y + hh} ${dientes} L${x} ${y + hh} Z`} fill={COLORES[i % 6]} />
            <circle cx={x + w / 2} cy={y + hh / 2} r={w / 6} fill="#00000030" />
            <path d={`M${x + w / 2} ${y + 10} l6 10 -6 10 -6 -10z`} fill="#00000030" />
          </g>
        )
      })}
    </svg>
  )
}

function Confeti({ w, h }: { w: number; h: number }) {
  let s = 11
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  return (
    <>
      {Array.from({ length: 34 }, (_, i) => {
        const size = 10 + r() * 16
        return (
          <span
            key={i}
            style={{
              position: 'absolute',
              left: r() * w,
              top: 120 + r() * (h - 240),
              width: size,
              height: r() > 0.5 ? size : size * 2,
              borderRadius: r() > 0.6 ? '50%' : 3,
              background: COLORES[i % 6],
              transform: `rotate(${r() * 180}deg)`,
              opacity: 0.55,
            }}
          />
        )
      })}
    </>
  )
}

type Props = { datos: DatosPost; formato: Formato; foto?: string }

const PosterFiesta = forwardRef<HTMLDivElement, Props>(function PosterFiesta({ datos, formato, foto }, ref) {
  const { w, h } = FORMATOS[formato]
  if (datos.estilo === 'candidata') return <CandidataFiesta ref={ref} datos={datos} w={w} h={h} foto={foto} />

  const f = FONDOS[datos.categoria]
  const compacto = formato === 'cuadrado'
  const alto = formato === 'historia'
  const largo = datos.titulo.length
  const palabra = Math.max(...datos.titulo.split(/\s+/).map((x) => x.length))
  const tam = Math.min(largo <= 10 ? 132 : largo <= 16 ? 108 : largo <= 22 ? 90 : 74, Math.floor(900 / (palabra * 0.9))) * (compacto ? 0.85 : alto ? 1.12 : 1)
  const fuente = "'Unbounded', sans-serif"

  const raiz: CSSProperties = {
    width: w,
    height: h,
    position: 'relative',
    overflow: 'hidden',
    color: '#fff',
    fontFamily: "'Bricolage Grotesque Variable', sans-serif",
    background: `radial-gradient(70% 45% at 50% 105%, ${datos.categoria === 'musica' ? '#ff2d87aa' : '#ffc93caa'}, transparent 70%), linear-gradient(165deg, ${f.a} 0%, ${f.b} 100%)`,
  }

  return (
    <div ref={ref} style={raiz}>
      {/* resplandor de rayos */}
      <div style={{ position: 'absolute', inset: -200, background: `repeating-conic-gradient(from 0deg at 50% ${alto ? 58 : 55}%, #ffffff1c 0deg 5deg, transparent 5deg 15deg)` }} />
      <Confeti w={w} h={h} />
      <Banderitas ancho={w} />

      <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', padding: `${alto ? 190 : compacto ? 120 : 140}px 64px ${alto ? 170 : 120}px` }}>
        {/* encabezado */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ width: compacto ? 220 : 250 }}>
            <EscudoTrazo className="block w-full h-auto" color="#ffffff" />
          </div>
          <span style={{ background: '#fff', color: NOCHE, fontFamily: fuente, fontWeight: 900, fontSize: 20, letterSpacing: '0.12em', padding: '12px 20px', borderRadius: 999, transform: 'rotate(3deg)', boxShadow: `5px 6px 0 ${NOCHE}` }}>
            {f.nombre.toUpperCase()}
          </span>
        </div>

        {/* títulos */}
        <div style={{ marginTop: compacto ? 18 : alto ? 70 : 34, transform: 'rotate(-3deg)', transformOrigin: 'left center' }}>
          {datos.ante && (
            <div style={{ fontFamily: "'Kaushan Script', cursive", fontSize: compacto ? 52 : 66, color: f.acento, lineHeight: 1, textShadow: `3px 4px 0 ${NOCHE}` }}>{datos.ante}</div>
          )}
          <div style={{ fontFamily: fuente, fontWeight: 900, fontSize: tam, lineHeight: 0.92, textTransform: 'uppercase', letterSpacing: '-0.02em', textShadow: extrusion(compacto ? 8 : 12), marginTop: 6 }}>
            {datos.titulo}
          </div>
        </div>

        {/* fecha + arte */}
        <div style={{ flex: 1, display: 'flex', flexDirection: alto ? 'column' : 'row', alignItems: alto ? 'flex-start' : 'center', gap: alto ? 10 : 36, marginTop: compacto ? 10 : 30, minHeight: 0, position: 'relative' }}>
          {/* sticker de fecha */}
          <div
            style={{
              flexShrink: 0,
              position: 'relative',
              zIndex: 2,
              background: '#fff',
              color: NOCHE,
              border: `8px solid ${NOCHE}`,
              borderRadius: 40,
              padding: compacto ? '16px 26px' : '22px 34px',
              textAlign: 'center',
              transform: 'rotate(-6deg)',
              boxShadow: `14px 16px 0 ${NOCHE}`,
            }}
          >
            {datos.dia ? (
              <>
                <div style={{ fontFamily: fuente, fontWeight: 700, fontSize: 24, letterSpacing: '0.1em', color: f.b, textTransform: 'uppercase' }}>{datos.diaSemana}</div>
                <div style={{ fontFamily: fuente, fontWeight: 900, fontSize: compacto ? 112 : 150, lineHeight: 0.95 }}>{datos.dia}</div>
                <div style={{ fontFamily: "'Kaushan Script', cursive", fontSize: 44, color: '#ff2d87', lineHeight: 1 }}>{datos.mes}</div>
              </>
            ) : (
              <>
                <div style={{ fontFamily: fuente, fontWeight: 900, fontSize: compacto ? 70 : 92, lineHeight: 0.95 }}>11—16</div>
                <div style={{ fontFamily: "'Kaushan Script', cursive", fontSize: 48, color: '#ff2d87', lineHeight: 1.1 }}>de enero</div>
                <div style={{ fontFamily: fuente, fontWeight: 700, fontSize: 24, letterSpacing: '0.2em', color: f.b }}>2027</div>
              </>
            )}
          </div>

          {/* arte o foto */}
          <div style={alto ? { position: 'absolute', inset: '40px -20px 0 120px', display: 'flex', alignItems: 'center', justifyContent: 'center' } : { flex: 1, height: '100%', maxHeight: compacto ? 330 : 470, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {foto ? (
              <div style={{ width: '100%', height: '100%', border: '16px solid #fff', outline: `6px solid ${NOCHE}`, borderRadius: 34, overflow: 'hidden', transform: 'rotate(4deg)', boxShadow: `16px 18px 0 ${NOCHE}` }}>
                <img src={foto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ) : (
              <div style={{ width: alto ? 'auto' : '100%', height: alto ? '100%' : undefined, aspectRatio: '1', maxHeight: '100%', borderRadius: '50%', background: `radial-gradient(circle, ${f.acento}55, transparent 68%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: `drop-shadow(8px 10px 0 ${NOCHE})` }}>
                <Ilustracion categoria={datos.categoria} color="#ffffff" />
              </div>
            )}
          </div>
        </div>

        {/* hora y lugar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 18, marginTop: compacto ? 12 : 26 }}>
          <span style={{ background: f.acento, color: NOCHE, fontFamily: fuente, fontWeight: 900, fontSize: compacto ? 34 : 42, padding: '12px 28px', borderRadius: 999, border: `6px solid ${NOCHE}`, boxShadow: `8px 9px 0 ${NOCHE}`, transform: 'rotate(-2deg)' }}>
            {datos.hora}
          </span>
          <span style={{ background: '#ffffff26', border: '3px solid #ffffff66', fontFamily: fuente, fontWeight: 700, fontSize: compacto ? 22 : 26, padding: '14px 24px', borderRadius: 999, textTransform: 'uppercase', maxWidth: 560 }}>
            📍 {datos.lugar}
          </span>
        </div>

        {/* firma */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: compacto ? 12 : 26 }}>
          <div style={{ height: compacto ? 150 : alto ? 250 : 200, marginLeft: -10 }}>
            <LogoSticker className="block h-full w-auto" capas={12} />
          </div>
          <div style={{ textAlign: 'right', fontFamily: fuente, fontWeight: 700, fontSize: 18, letterSpacing: '0.12em', lineHeight: 1.6 }}>
            TAXISCO, SANTA ROSA
            <br />
            <span style={{ opacity: 0.8 }}>{PIE_INSTITUCIONAL.toUpperCase()}</span>
          </div>
        </div>
      </div>

      {/* cinta inferior */}
      <div style={{ position: 'absolute', left: -40, right: -40, bottom: compacto ? 22 : 34, transform: 'rotate(-2deg)', background: NOCHE, color: f.acento, fontFamily: fuente, fontWeight: 900, fontSize: 24, letterSpacing: '0.08em', whiteSpace: 'nowrap', padding: '12px 0', textAlign: 'center' }}>
        TAXIFER 2027 ✦ FERIA TITULAR ✦ 11—16 ENERO ✦ ¡TE ESPERAMOS! ✦ TAXIFER 2027 ✦ FERIA TITULAR
      </div>
      <div className="franja" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 14 }} />
    </div>
  )
})

/* ============ CANDIDATA · estilo fiesta ============ */
const CandidataFiesta = forwardRef<HTMLDivElement, { datos: DatosPost; w: number; h: number; foto?: string }>(function CandidataFiesta({ datos, w, h, foto }, ref) {
  const fuente = "'Unbounded', sans-serif"
  const nombre = (datos.nombre ?? '').toUpperCase()
  const tam = Math.min(150, Math.floor((w - 120) / Math.max(5, nombre.length) / 0.86))
  const alto = h > 1500
  return (
    <div ref={ref} style={{ width: w, height: h, position: 'relative', overflow: 'hidden', color: '#fff', background: 'radial-gradient(70% 45% at 50% 100%, #ffc93cbb, transparent 70%), linear-gradient(165deg, #ff2d87, #7b1fb8)' }}>
      <div style={{ position: 'absolute', inset: -200, background: 'repeating-conic-gradient(from 0deg at 50% 45%, #ffffff1c 0deg 5deg, transparent 5deg 15deg)' }} />
      <Confeti w={w} h={h} />
      <Banderitas ancho={w} />

      <div style={{ position: 'absolute', top: alto ? 170 : 130, left: 64, width: 240 }}>
        <EscudoTrazo className="block w-full h-auto" color="#ffffff" />
      </div>
      <div style={{ position: 'absolute', top: alto ? 180 : 140, right: 64, fontFamily: "'Kaushan Script', cursive", fontSize: 60, color: '#ffc93c', transform: 'rotate(-6deg)', textShadow: `3px 4px 0 ${NOCHE}` }}>
        Candidata
      </div>

      {/* arco con foto */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: alto ? 330 : 250,
          width: 620,
          height: alto ? 1000 : 720,
          marginLeft: -310,
          borderRadius: '320px 320px 40px 40px',
          border: '18px solid #fff',
          outline: `7px solid ${NOCHE}`,
          boxShadow: `18px 20px 0 ${NOCHE}`,
          overflow: 'hidden',
          background: 'linear-gradient(#ffffff33, #ffffff10)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 28,
          fontWeight: 700,
        }}
      >
        {foto ? <img src={foto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'Sube la foto de la candidata'}
      </div>

      {/* nombre */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: alto ? 400 : 290, textAlign: 'center', transform: 'rotate(-4deg)' }}>
        <div style={{ fontFamily: fuente, fontWeight: 900, fontSize: tam, lineHeight: 0.9, textShadow: extrusion(12) }}>{nombre}</div>
        <div style={{ fontFamily: "'Kaushan Script', cursive", fontSize: 64, color: '#ffc93c', textShadow: `3px 4px 0 ${NOCHE}`, marginTop: 4 }}>{datos.apellido}</div>
      </div>

      {/* pie */}
      <div style={{ position: 'absolute', left: 64, right: 64, bottom: alto ? 190 : 90, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <div style={{ height: 180 }}>
          <LogoSticker className="block h-full w-auto" capas={12} />
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ display: 'inline-block', background: '#fff', color: NOCHE, fontFamily: fuente, fontWeight: 900, fontSize: 26, padding: '12px 22px', borderRadius: 999, boxShadow: `6px 7px 0 ${NOCHE}`, transform: 'rotate(2deg)' }}>
            REINA TAXIFER 2027
          </span>
          <div style={{ marginTop: 14, fontFamily: fuente, fontWeight: 700, fontSize: 20 }}>
            Coronación · {datos.dia} {datos.mes} · {datos.hora}
          </div>
        </div>
      </div>
      <div className="franja" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 14 }} />
    </div>
  )
})

export default PosterFiesta
