/**
 * Fachada de la Iglesia de Taxisco (vista frontal, vectorial).
 * Basada en la parroquia: cuerpo central con puerta en arco y columnas dobles,
 * balaustrada, remate con óculo y cruz, y dos campanarios laterales.
 * Origen (0,0) = centro de la base. Alto total ≈ 350 unidades, ancho ≈ 380.
 *
 *  - `Silueta`: solo la forma exterior (para contornos y extrusión 3D).
 *  - `Detalle`: la iglesia a color.
 *  - `Trazo`: la iglesia en línea (para escudos, posts elegantes).
 */

const SILUETA = (
  <>
    {/* campanarios */}
    <rect x="-190" y="-232" width="78" height="232" />
    <rect x="112" y="-232" width="78" height="232" />
    <rect x="-176" y="-262" width="50" height="34" />
    <rect x="126" y="-262" width="50" height="34" />
    <path d="M-176 -262 Q-151 -296 -126 -262 Z M126 -262 Q151 -296 176 -262 Z" />
    <rect x="-153" y="-312" width="4" height="30" />
    <rect x="149" y="-312" width="4" height="30" />
    {/* cuerpo */}
    <rect x="-118" y="-176" width="236" height="176" />
    {/* segundo cuerpo */}
    <rect x="-86" y="-246" width="172" height="74" />
    <path d="M-86 -176 Q-112 -190 -118 -176 Z M86 -176 Q112 -190 118 -176 Z" />
    {/* remate */}
    <path d="M-48 -246 L-48 -292 Q0 -322 48 -292 L48 -246 Z" />
    <rect x="-8" y="-366" width="16" height="64" />
    <rect x="-24" y="-348" width="48" height="14" />
  </>
)

export function IglesiaSilueta() {
  return <g>{SILUETA}</g>
}

/** Iglesia a color (amarillo Taxisco + molduras blancas) */
export function IglesiaDetalle({ linea = '#0a1033', muro = '#ffc93c', moldura = '#ffffff', puerta = '#1a1230' }: { linea?: string; muro?: string; moldura?: string; puerta?: string }) {
  const sw = 5
  return (
    <g stroke={linea} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round">
      {/* ====== CAMPANARIOS ====== */}
      {[-1, 1].map((l) => {
        const x0 = l < 0 ? -190 : 112
        const cx = x0 + 39
        return (
          <g key={l}>
            <rect x={x0} y="-232" width="78" height="232" fill={muro} />
            {/* cornisas */}
            <rect x={x0 - 6} y="-142" width="90" height="12" fill={moldura} />
            <rect x={x0 - 6} y="-236" width="90" height="12" fill={moldura} />
            {/* ventana con frontón */}
            <path d={`M${cx - 18} -40 L${cx - 18} -82 Q${cx} -102 ${cx + 18} -82 L${cx + 18} -40 Z`} fill={puerta} />
            <path d={`M${cx - 26} -104 L${cx} -122 L${cx + 26} -104 Z`} fill={moldura} />
            {/* campana */}
            <path d={`M${cx - 18} -150 L${cx - 18} -196 Q${cx} -216 ${cx + 18} -196 L${cx + 18} -150 Z`} fill={puerta} />
            <path d={`M${cx - 9} -164 Q${cx - 9} -186 ${cx} -186 Q${cx + 9} -186 ${cx + 9} -164 Z`} fill={muro} strokeWidth="3" />
            {/* linternilla */}
            <rect x={cx - 25} y="-262" width="50" height="34" fill={muro} />
            <circle cx={cx} cy="-246" r="7" fill={puerta} strokeWidth="3" />
            <path d={`M${cx - 25} -262 Q${cx} -296 ${cx + 25} -262 Z`} fill={moldura} />
            <line x1={cx} y1="-284" x2={cx} y2="-312" />
            <circle cx={cx} cy="-312" r="4" fill={moldura} strokeWidth="3" />
          </g>
        )
      })}

      {/* ====== CUERPO CENTRAL ====== */}
      <rect x="-118" y="-176" width="236" height="176" fill={muro} />
      {/* columnas dobles */}
      {[-96, -76, 66, 86].map((x) => (
        <rect key={x} x={x} y="-160" width="12" height="160" fill={moldura} strokeWidth="3.5" />
      ))}
      {/* puerta en arco con archivolta */}
      <path d="M-52 0 L-52 -78 Q0 -136 52 -78 L52 0" fill={moldura} />
      <path d="M-36 0 L-36 -76 Q0 -116 36 -76 L36 0 Z" fill={puerta} />
      <circle cx="-58" cy="-118" r="9" fill={moldura} strokeWidth="3" />
      <circle cx="58" cy="-118" r="9" fill={moldura} strokeWidth="3" />
      {/* cornisa */}
      <rect x="-126" y="-180" width="252" height="16" fill={moldura} />

      {/* ====== SEGUNDO CUERPO ====== */}
      <path d="M-86 -180 Q-112 -192 -118 -180" fill={moldura} />
      <path d="M86 -180 Q112 -192 118 -180" fill={moldura} />
      <rect x="-86" y="-246" width="172" height="66" fill={muro} />
      {/* balaustrada */}
      <rect x="-86" y="-196" width="172" height="16" fill={moldura} strokeWidth="3.5" />
      {Array.from({ length: 9 }, (_, i) => -72 + i * 18).map((x) => (
        <line key={x} x1={x} y1="-194" x2={x} y2="-182" strokeWidth="3" />
      ))}
      {/* ventana central */}
      <path d="M-16 -200 L-16 -224 Q0 -240 16 -224 L16 -200 Z" fill={puerta} />
      {[-60, -42, 30, 48].map((x) => (
        <rect key={x} x={x} y="-240" width="10" height="42" fill={moldura} strokeWidth="3" />
      ))}
      <rect x="-92" y="-252" width="184" height="10" fill={moldura} />

      {/* volutas */}
      <path d="M-48 -252 C-70 -252 -80 -268 -66 -276 C-56 -282 -50 -270 -58 -266" fill="none" strokeWidth="5" />
      <path d="M48 -252 C70 -252 80 -268 66 -276 C56 -282 50 -270 58 -266" fill="none" strokeWidth="5" />

      {/* ====== REMATE ====== */}
      <path d="M-48 -246 L-48 -292 Q0 -322 48 -292 L48 -246 Z" fill={muro} />
      <path d="M-54 -292 Q0 -328 54 -292" fill="none" stroke={linea} strokeWidth="12" />
      <path d="M-54 -292 Q0 -328 54 -292" fill="none" stroke={moldura} strokeWidth="5" />
      <circle cx="0" cy="-272" r="14" fill={puerta} />
      <circle cx="0" cy="-272" r="6" fill={moldura} strokeWidth="2.5" />
      {/* cruz */}
      <rect x="-7" y="-366" width="14" height="58" rx="2" fill={moldura} />
      <rect x="-23" y="-350" width="46" height="13" rx="2" fill={moldura} />

      {/* gradas */}
      <rect x="-70" y="-6" width="140" height="10" fill={moldura} strokeWidth="3.5" />
    </g>
  )
}

/** Iglesia en una sola línea (monolínea), hereda el color con currentColor */
export function IglesiaTrazo({ grosor = 6 }: { grosor?: number }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth={grosor} strokeLinejoin="round" strokeLinecap="round">
      {[-151, 151].map((cx) => (
        <g key={cx}>
          <rect x={cx - 39} y="-232" width="78" height="232" />
          <line x1={cx - 39} y1="-136" x2={cx + 39} y2="-136" />
          <path d={`M${cx - 16} -150 L${cx - 16} -192 Q${cx} -210 ${cx + 16} -192 L${cx + 16} -150`} />
          <path d={`M${cx - 15} -40 L${cx - 15} -80 Q${cx} -96 ${cx + 15} -80 L${cx + 15} -40 Z`} />
          <rect x={cx - 25} y="-262" width="50" height="30" />
          <path d={`M${cx - 25} -262 Q${cx} -294 ${cx + 25} -262`} />
          <line x1={cx} y1="-282" x2={cx} y2="-310" />
        </g>
      ))}
      <rect x="-112" y="-176" width="224" height="176" />
      {[-90, -70, 70, 90].map((x) => (
        <line key={x} x1={x} y1="-158" x2={x} y2="0" />
      ))}
      <path d="M-50 0 L-50 -78 Q0 -134 50 -78 L50 0" />
      <path d="M-34 0 L-34 -76 Q0 -112 34 -76 L34 0" />
      <path d="M-86 -176 L-86 -246 L86 -246 L86 -176" />
      <line x1="-86" y1="-194" x2="86" y2="-194" />
      <path d="M-15 -200 L-15 -222 Q0 -238 15 -222 L15 -200" />
      <path d="M-48 -246 L-48 -292 Q0 -322 48 -292 L48 -246" />
      <circle cx="0" cy="-272" r="12" />
      <line x1="0" y1="-312" x2="0" y2="-364" />
      <line x1="-20" y1="-344" x2="20" y2="-344" />
    </g>
  )
}
