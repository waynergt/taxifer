import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react'
import { INVITACIONES, type Invitacion } from '../data/feria'

/** Invitación en grande, con descarga y paso entre piezas */
export function VisorInvitacion({ archivo, lista = INVITACIONES, onCambiar, onCerrar }: { archivo: string; lista?: Invitacion[]; onCambiar: (a: string) => void; onCerrar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const i = lista.findIndex((x) => x.archivo === archivo)
  const inv = lista[i]
  const mover = (d: number) => onCambiar(lista[(i + d + lista.length) % lista.length].archivo)

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal()
  }, [])

  const boton = 'grid size-11 shrink-0 place-items-center rounded-full bg-white/15 hover:bg-white/30 transition-colors'
  return (
    <dialog
      ref={ref}
      aria-label={`${inv.titulo}, ${inv.fecha}`}
      onClose={onCerrar}
      onClick={(e) => e.target === e.currentTarget && onCerrar()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') mover(-1)
        if (e.key === 'ArrowRight') mover(1)
      }}
      className="m-auto max-h-none max-w-none bg-transparent p-3 text-white backdrop:bg-tinta/90"
    >
      <div className="flex w-[min(92vw,30rem,calc((100svh-9rem)*0.8))] flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-display font-black">{inv.titulo}</p>
            <p className="text-sm text-sol">{inv.fecha}</p>
          </div>
          <button onClick={onCerrar} aria-label="Cerrar" className={boton}><X size={20} /></button>
        </div>
        <img src={`/invitaciones/${inv.archivo}.webp`} alt={`Imagen oficial: ${inv.titulo}, ${inv.fecha}`} width={1080} height={1350} className="h-auto w-full rounded-2xl" />
        <div className="flex items-center justify-between gap-3">
          <button onClick={() => mover(-1)} aria-label="Anterior" className={boton}><ChevronLeft size={20} /></button>
          <a href={`/invitaciones/${inv.archivo}.jpg`} download={`taxifer2027-${inv.archivo}.jpg`} className="inline-flex items-center gap-2 rounded-full bg-sol px-5 py-3 font-bold text-noche">
            <Download size={18} /> Descargar
          </a>
          <button onClick={() => mover(1)} aria-label="Siguiente" className={boton}><ChevronRight size={20} /></button>
        </div>
      </div>
    </dialog>
  )
}

/** Tira deslizable de imágenes oficiales: las invitaciones, o la lista que se le pase */
export default function GaleriaInvitaciones({ lista = INVITACIONES }: { lista?: Invitacion[] }) {
  const [abierta, setAbierta] = useState<string | null>(null)
  return (
    <>
      <ul className="flex snap-x gap-4 overflow-x-auto px-4 pb-4 sm:px-[max(1rem,calc((100vw-72rem)/2+1rem))]">
        {lista.map((x) => (
          <li key={x.archivo} className="w-52 shrink-0 snap-center sm:w-64">
            <button onClick={() => setAbierta(x.archivo)} className="group block w-full text-left">
              <img src={`/invitaciones/${x.archivo}.webp`} alt="" loading="lazy" width={1080} height={1350} className="h-auto w-full rounded-2xl ring-1 ring-white/15 transition-transform group-hover:-translate-y-1" />
              <span className="mt-3 block font-bold leading-snug">{x.titulo}</span>
              <span className="block text-sm text-sol">{x.fecha}</span>
            </button>
          </li>
        ))}
      </ul>
      {abierta && <VisorInvitacion archivo={abierta} lista={lista} onCambiar={setAbierta} onCerrar={() => setAbierta(null)} />}
    </>
  )
}
