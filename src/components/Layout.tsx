import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, MapPin, Mail, MessageCircle } from 'lucide-react'
import LogoSticker from './logos/LogoSticker'
import { FERIA } from '../data/feria'

const LINKS = [
  { to: '/', txt: 'Inicio' },
  { to: '/programa', txt: 'Programa' },
  { to: '/revista', txt: 'Revista' },
  { to: '/publicidad', txt: 'Publicidad' },
  { to: '/marca', txt: 'Marca' },
]

export function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const [scroll, setScroll] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const f = () => setScroll(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    setAbierto(false)
  }, [pathname])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scroll || abierto ? 'bg-noche/85 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.3)]' : ''}`}>
      <div className="franja h-1" />
      <nav className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3" aria-label="Taxifer 2027 inicio">
          <LogoSticker className="h-12 sm:h-14 w-auto" capas={8} iglesia={false} />
        </Link>

        <ul className="hidden md:flex items-center gap-1 rounded-full bg-white/5 p-1.5 ring-1 ring-white/10">
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end
                className={({ isActive }) =>
                  `block rounded-full px-5 py-2 text-sm font-bold transition-all ${isActive ? 'bg-sol text-noche shadow-[0_3px_0_#c98a00]' : 'text-white/80 hover:text-white hover:bg-white/10'}`
                }
              >
                {l.txt}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <img src="/logo-muni.png" alt="Municipalidad de Taxisco" className="h-12 w-12 rounded-full bg-white object-contain p-1" />
        </div>

        <button className="md:hidden rounded-xl bg-white/10 p-2.5" onClick={() => setAbierto((v) => !v)} aria-label="Menú" aria-expanded={abierto}>
          {abierto ? <X /> : <Menu />}
        </button>
      </nav>

      {abierto && (
        <ul className="md:hidden px-4 pb-6 space-y-2 anim-entrar">
          {LINKS.map((l, i) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end
                className={({ isActive }) =>
                  `block rounded-2xl px-5 py-4 font-display font-black text-2xl ${isActive ? 'bg-sol text-noche' : 'bg-white/5 text-white'}`
                }
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {l.txt}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export function Footer() {
  return (
    <footer className="relative bg-tinta pt-16 pb-8 overflow-hidden">
      <div className="franja absolute inset-x-0 top-0 h-2" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <LogoSticker className="h-24 w-auto" capas={10} iglesia={false} />
          <p className="mt-4 max-w-xs text-white/70 leading-relaxed">
            La feria titular de Taxisco, Santa Rosa. Con fe, tradición y la alegría de todo un pueblo.
          </p>
        </div>
        <div>
          <h3 className="font-display font-black text-sol tracking-wide">Contacto</h3>
          <ul className="mt-4 space-y-3 text-white/80">
            <li className="flex gap-3"><MapPin className="shrink-0 text-fucsia" size={20} /> Palacio Municipal, Taxisco, Santa Rosa</li>
            <li className="flex gap-3"><Mail className="shrink-0 text-fucsia" size={20} /> <span className="min-w-0 break-all">recepcionmunicipal2024@munitaxisco.gob.gt</span></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display font-black text-sol tracking-wide">Síguenos</h3>
          <div className="mt-4 flex gap-3">
            <a href={FERIA.redes.facebook} target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-white/10 px-5 py-3 font-bold hover:bg-cielo transition-colors">Facebook</a>
            <a href={FERIA.redes.tiktok} target="_blank" rel="noopener noreferrer" className="rounded-2xl bg-white/10 px-5 py-3 font-bold hover:bg-fucsia transition-colors">TikTok</a>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <img src="/logo-muni.png" alt="" className="h-14 w-14 rounded-full bg-white object-contain p-1" />
            <span className="text-sm text-white/70">Organiza<br /><b className="text-white">{FERIA.organiza}</b></span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-4 pt-6 text-sm sm:flex-row sm:px-6">
        <p className="text-white/40">© {FERIA.anio} {FERIA.organiza} · Taxifer {FERIA.anio}</p>
        <a
          href={FERIA.desarrollador.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-white/5 py-2 pl-2 pr-4 ring-1 ring-white/10 transition-colors hover:bg-[#25D366]/15 hover:ring-[#25D366]/50"
          aria-label={`Desarrollado por ${FERIA.desarrollador.nombre}. Escribir por WhatsApp`}
        >
          <span className="grid size-8 place-items-center rounded-full bg-[#25D366] text-white">
            <MessageCircle size={17} />
          </span>
          <span className="text-white/60">
            Desarrollado por <b className="text-white">{FERIA.desarrollador.nombre}</b>
          </span>
        </a>
      </div>
    </footer>
  )
}
