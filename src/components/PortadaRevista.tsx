import LogoSticker from './logos/LogoSticker'
import { FERIA } from '../data/feria'

/** Portada de la revista en 3D (Inicio y página “Muy pronto”) */
export function PortadaRevista() {
  return (
    <div className="relative mx-auto w-64 sm:w-80 [perspective:1400px]">
      <div className="relative aspect-[3/4] rounded-r-2xl rounded-l-md bg-gradient-to-br from-noche-3 via-morado to-fucsia shadow-[30px_40px_60px_rgba(0,0,0,0.5)] [transform:rotateY(-22deg)_rotateX(6deg)] transition-transform duration-700 hover:[transform:rotateY(-6deg)_rotateX(2deg)] overflow-hidden">
        <div className="absolute inset-y-0 left-0 w-3 bg-black/30" />
        <div className="absolute inset-x-0 top-0 h-2 franja" />
        <div className="p-5 pt-8 text-center">
          <p className="text-[0.6rem] font-bold uppercase tracking-[0.35em] text-sol">Revista oficial</p>
          <LogoSticker className="w-full mt-2" capas={10} />
          <p className="mt-4 font-serif italic text-white/90">Edición de feria {FERIA.anio}</p>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-1/3 bg-[radial-gradient(80%_100%_at_50%_100%,#ffc93c88,transparent)]" />
      </div>
    </div>
  )
}
