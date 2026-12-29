import { forwardRef, useId } from 'react'
import { IglesiaDetalle, IglesiaSilueta } from './Iglesia'

/**
 * VERSIÓN 1 · "STICKER 3D"
 * Lettering script estilo calcomanía (inspirado en tus referencias "Slab / Super / Sports"),
 * con extrusión 3D fucsia→morado, contorno grueso y swoosh deportivo.
 * Con `iglesia` (por defecto) lleva la fachada de la Iglesia de Taxisco y un resplandor detrás.
 * Sin iglesia = versión reducida para menús, firmas y tamaños pequeños.
 */
type Props = { className?: string; capas?: number; iglesia?: boolean; rayos?: boolean }

const LogoSticker = forwardRef<SVGSVGElement, Props>(function LogoSticker({ className, capas = 18, iglesia = true, rayos = true }, ref) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const id = (s: string) => `${uid}-${s}`

  return (
    <svg ref={ref} viewBox={iglesia ? '0 -300 900 840' : '64 44 790 470'} className={className} role="img" aria-label="Taxifer 2027" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={id('cara')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffd9ea" />
        </linearGradient>
        <linearGradient id={id('ext')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff2d87" />
          <stop offset="1" stopColor="#7b3ff2" />
        </linearGradient>
        <linearGradient id={id('swoosh')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffc93c" />
          <stop offset="0.5" stopColor="#ff7a1a" />
          <stop offset="1" stopColor="#ff2d87" />
        </linearGradient>
        <radialGradient id={id('luz')}>
          <stop offset="0" stopColor="#ffe9a8" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="#ffc93c" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff7a1a" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id('circulo')}>
          <circle cx="455" cy="10" r="300" />
        </clipPath>
        <g id={id('iglesia')}>
          <IglesiaSilueta />
        </g>
        <g id={id('palabra')}>
          <text x="455" y="292" textAnchor="middle" fontFamily="'Kaushan Script', cursive" fontSize="232">
            Taxifer
          </text>
          <path d="M150 352 C 330 322, 600 318, 800 268 C 640 352, 420 372, 175 384 Z" />
        </g>
      </defs>

      {iglesia && (
        <g>
          {/* resplandor y rayos detrás de la iglesia */}
          <circle cx="455" cy="10" r="300" fill={`url(#${id('luz')})`} />
          {rayos && (
            <g clipPath={`url(#${id('circulo')})`} opacity="0.5">
              {Array.from({ length: 28 }, (_, i) => (
                <path key={i} d="M455 10 L446 -310 L464 -310 Z" fill={i % 2 ? '#ffffff' : '#ffc93c'} transform={`rotate(${i * (360 / 28)} 455 10)`} />
              ))}
            </g>
          )}
          <g transform="translate(455 176)">
            {/* sombra */}
            <use href={`#${id('iglesia')}`} fill="#0a1033" stroke="#0a1033" strokeWidth="40" strokeLinejoin="round" opacity="0.3" transform={`translate(${capas * 0.7 + 6} ${capas + 10})`} />
            {/* extrusión 3D */}
            {Array.from({ length: Math.round(capas * 0.8) }, (_, i) => Math.round(capas * 0.8) - i).map((i) => (
              <use key={i} href={`#${id('iglesia')}`} fill={`url(#${id('ext')})`} stroke={`url(#${id('ext')})`} strokeWidth="26" strokeLinejoin="round" transform={`translate(${i * 0.7} ${i * 1.05})`} />
            ))}
            {/* contorno sticker */}
            <use href={`#${id('iglesia')}`} fill="#0a1033" stroke="#0a1033" strokeWidth="26" strokeLinejoin="round" />
            <IglesiaDetalle />
          </g>
        </g>
      )}

      <g transform="rotate(-7 450 280)">
        {/* sombra suave */}
        <use href={`#${id('palabra')}`} fill="#0a1033" stroke="#0a1033" strokeWidth="46" strokeLinejoin="round" opacity="0.35" transform={`translate(${capas + 8} ${capas + 14})`} />
        {/* extrusión 3D */}
        {Array.from({ length: capas }, (_, i) => capas - i).map((i) => (
          <use key={i} href={`#${id('palabra')}`} fill={`url(#${id('ext')})`} stroke={`url(#${id('ext')})`} strokeWidth="30" strokeLinejoin="round" transform={`translate(${i * 0.7} ${i * 1.05})`} />
        ))}
        {/* contorno sticker */}
        <use href={`#${id('palabra')}`} fill="#0a1033" stroke="#0a1033" strokeWidth="30" strokeLinejoin="round" />
        {/* cara */}
        <use href={`#${id('palabra')}`} fill={`url(#${id('cara')})`} />
        {/* swoosh de color encima */}
        <path d="M150 352 C 330 322, 600 318, 800 268 C 640 352, 420 372, 175 384 Z" fill={`url(#${id('swoosh')})`} />
      </g>

      {/* Etiqueta: feria titular */}
      <g transform="rotate(-7 450 280)">
        <rect x="128" y="412" width="404" height="56" rx="28" fill="#0a1033" />
        <text x="330" y="449" textAnchor="middle" fontFamily="'Unbounded', sans-serif" fontWeight="700" fontSize="22" letterSpacing="4" fill="#ffffff">
          FERIA TITULAR · TAXISCO
        </text>
      </g>

      {/* Insignia 2027 */}
      <g transform="rotate(-7 450 280)">
        <rect x="566" y="392" width="226" height="100" rx="22" fill="#0a1033" transform="translate(8 10)" />
        <rect x="566" y="392" width="226" height="100" rx="22" fill="#ffc93c" stroke="#0a1033" strokeWidth="8" />
        <text x="679" y="466" textAnchor="middle" fontFamily="'Unbounded', sans-serif" fontWeight="900" fontSize="62" fill="#0a1033">
          2027
        </text>
      </g>

      {/* destellos */}
      <g fill="#ffc93c">
        <path d="M108 110 l10 26 26 10 -26 10 -10 26 -10 -26 -26 -10 26 -10z" />
        <path d="M822 96 l7 18 18 7 -18 7 -7 18 -7 -18 -18 -7 18 -7z" fill="#00c2b2" />
        <path d="M800 186 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5z" fill="#ff2d87" />
      </g>
    </svg>
  )
})

export default LogoSticker
