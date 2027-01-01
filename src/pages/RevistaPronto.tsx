import { Link } from 'react-router-dom'
import { CalendarDays, Church } from 'lucide-react'
import { PapelPicado } from '../components/ui'
import { PortadaRevista } from '../components/PortadaRevista'
import { FERIA } from '../data/feria'

/** Se muestra en /revista mientras REVISTA_LISTA (feria.ts) sea false */
export default function RevistaPronto() {
  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-[radial-gradient(80%_60%_at_50%_0%,#4a1ba6,#141b4d_55%,#0a1033)] pt-[calc(8.1vw+7rem)] pb-24 sm:pt-[calc(8.1vw+8.5rem)]">
      <PapelPicado className="absolute inset-x-0 top-16 sm:top-20" cantidad={12} />
      <div className="relative mx-auto grid max-w-5xl items-center gap-14 px-4 md:grid-cols-2">
        <PortadaRevista />
        <div className="text-center md:text-left">
          <p className="-rotate-2 font-script text-5xl text-sol sm:text-7xl">¡Muy pronto!</p>
          <h1 className="mt-8 font-display text-4xl font-black uppercase leading-none tracking-tight sm:text-5xl">Revista digital</h1>
          <p className="mx-auto mt-6 max-w-md text-lg text-white/85 md:mx-0">
            Estamos terminando la revista oficial de Taxifer {FERIA.anio}. Mientras tanto, ya puedes ver todo el programa de la feria.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row md:flex-col md:items-start">
            <Link to="/programa" className="inline-flex items-center justify-center gap-2 rounded-full bg-sol px-7 py-4 font-display font-black text-noche shadow-[0_6px_0_#c98a00] transition-transform hover:-translate-y-1">
              <CalendarDays aria-hidden /> Ver programa
            </Link>
            <Link to="/programa-religioso" className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-7 py-4 font-display font-black ring-2 ring-white/30 transition-colors hover:bg-white/20">
              <Church aria-hidden /> Programa religioso
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
