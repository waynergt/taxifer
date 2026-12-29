/** Logo oficial completo de la Municipalidad, sobre una placa blanca para que se lean todas sus letras */
export function PlacaMuni({ className = '' }: { className?: string }) {
  return <img src="/logo-muni.png" alt="Municipalidad de Taxisco, Santa Rosa" width={600} height={600} className={`h-auto bg-white object-contain ${className}`} />
}

/** Escudo sin recortar y con el nombre al lado: versión para el encabezado, donde el logo completo quedaría muy pequeño */
export function FirmaMuni() {
  return (
    <div className="flex items-center gap-2.5 sm:gap-3" role="img" aria-label="Municipalidad de Taxisco, Santa Rosa">
      <img src="/escudo-muni.webp" alt="" width={326} height={300} className="h-11 w-auto sm:h-14 [filter:drop-shadow(1.5px_0_0_#fff)_drop-shadow(-1.5px_0_0_#fff)_drop-shadow(0_1.5px_0_#fff)_drop-shadow(0_-1.5px_0_#fff)]" />
      <span className="leading-none text-white max-[359px]:hidden">
        <span className="block text-[0.65rem] font-bold sm:text-xs">Municipalidad de</span>
        <span className="mt-1 block font-display text-sm font-black sm:text-lg">Taxisco</span>
      </span>
    </div>
  )
}
