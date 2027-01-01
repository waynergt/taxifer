import { NavLink } from 'react-router-dom'
import { CalendarDays, Church } from 'lucide-react'

/** Paso entre el programa de actividades y el religioso */
export function CambioPrograma() {
  return (
    <nav aria-label="Programas" className="mt-7 flex flex-wrap justify-center gap-2">
      {[
        { to: '/programa', txt: 'Actividades', icono: <CalendarDays size={18} aria-hidden /> },
        { to: '/programa-religioso', txt: 'Religioso', icono: <Church size={18} aria-hidden /> },
      ].map((p) => (
        <NavLink
          key={p.to}
          to={p.to}
          end
          className={({ isActive }) =>
            `inline-flex items-center gap-2 rounded-full px-5 py-3 font-display text-sm font-black transition-colors ${isActive ? 'bg-sol text-noche shadow-[0_4px_0_#c98a00]' : 'text-white ring-2 ring-white/40 hover:bg-white/15'}`
          }
        >
          {p.icono} {p.txt}
        </NavLink>
      ))}
    </nav>
  )
}
