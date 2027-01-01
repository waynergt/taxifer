import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Camera, Clapperboard, Crown, type LucideIcon } from 'lucide-react'
import { PapelPicado } from '../components/ui'
import { FERIA } from '../data/feria'

const portada = 'absolute top-1/2 left-1/2 w-[38%] -translate-y-1/2 rounded-xl shadow-[0_10px_24px_rgba(0,0,0,0.45)] ring-2 ring-white'

const ALBUMES: { titulo: string; texto: string; Icono: LucideIcon; fondo: string; giro: string; imagen: ReactNode }[] = [
  {
    titulo: 'Candidatas',
    texto: `La sesión de fotos de las candidatas a Señoritas Taxifer ${FERIA.anio}.`,
    Icono: Crown,
    fondo: 'from-fucsia to-morado',
    giro: 'md:-rotate-2',
    imagen: <img src="/eventos/corona.webp" alt="" className="absolute inset-0 m-auto w-[78%] drop-shadow-[0_16px_18px_rgba(0,0,0,0.4)]" />,
  },
  {
    titulo: 'Videos',
    texto: 'Las invitaciones y todos los videos de la feria en un solo lugar.',
    Icono: Clapperboard,
    fondo: 'from-cielo to-noche-3',
    giro: 'md:rotate-1',
    imagen: (
      <>
        <img src="/videos/recorrido-hipico-vertical.webp" alt="" className={`${portada} -translate-x-[118%] -rotate-12`} />
        <img src="/videos/desfile-hipico-vertical.webp" alt="" className={`${portada} translate-x-[18%] rotate-12`} />
        <img src="/videos/rodeo-mtn-fjb.webp" alt="" className={`${portada} -translate-x-1/2`} />
      </>
    ),
  },
  {
    titulo: 'Fotos de cada evento',
    texto: 'Lo mejor de cada actividad, del primer día al último.',
    Icono: Camera,
    fondo: 'from-sol to-naranja',
    giro: 'md:-rotate-1',
    imagen: <img src="/eventos/pinata.webp" alt="" className="absolute inset-0 m-auto h-[88%] drop-shadow-[0_16px_18px_rgba(0,0,0,0.35)]" />,
  },
]

/** /galeria mientras no haya fotos ni videos que mostrar */
export default function GaleriaPronto() {
  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-[radial-gradient(80%_60%_at_50%_0%,#4a1ba6,#141b4d_55%,#0a1033)] pt-[calc(8.1vw+7rem)] pb-24 sm:pt-[calc(8.1vw+8.5rem)]">
      <PapelPicado className="absolute inset-x-0 top-16 sm:top-20" cantidad={12} />
      <div className="relative mx-auto max-w-6xl px-4 text-center">
        <p className="-rotate-2 font-script text-5xl text-sol sm:text-7xl">¡Muy pronto!</p>
        <h1 className="mt-6 font-display text-5xl font-black uppercase leading-none tracking-tight sm:text-7xl">Galería</h1>
        <p className="mx-auto mt-6 max-w-xl text-balance text-lg text-white/85">
          Aquí vas a encontrar las fotos y los videos de Taxifer {FERIA.anio}. Iremos agregando los de cada evento.
        </p>
        <ul className="mx-auto mt-12 grid max-w-sm gap-8 md:max-w-none md:grid-cols-3">
          {ALBUMES.map(({ titulo, texto, Icono, fondo, giro, imagen }) => (
            <li key={titulo} className={`${giro} rounded-3xl bg-white p-3 pb-6 text-left text-noche shadow-[0_24px_50px_rgba(0,0,0,0.4)]`}>
              <div className={`relative aspect-[5/4] overflow-hidden rounded-2xl bg-gradient-to-br ${fondo}`}>{imagen}</div>
              <h2 className="mt-5 flex items-center gap-2 px-2 font-display text-xl font-black leading-tight">
                <Icono aria-hidden className="size-6 shrink-0 text-fucsia" /> {titulo}
              </h2>
              <p className="mt-2 px-2 text-noche/80">{texto}</p>
            </li>
          ))}
        </ul>
        <Link to="/programa" className="mt-14 inline-flex items-center justify-center gap-2 rounded-full bg-sol px-7 py-4 font-display font-black text-noche shadow-[0_6px_0_#c98a00] transition-transform hover:-translate-y-1">
          <CalendarDays aria-hidden /> Ver programa
        </Link>
      </div>
    </div>
  )
}
