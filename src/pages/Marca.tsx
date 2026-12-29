import { useRef, useState, type ReactNode, type RefObject } from 'react'
import { Check, Copy, Download, Moon, Sun } from 'lucide-react'
import LogoSticker from '../components/logos/LogoSticker'
import LogoRueda from '../components/logos/LogoRueda'
import LogoEmblema from '../components/logos/LogoEmblema'
import EscudoTrazo from '../components/logos/EscudoTrazo'
import { descargarPNG, descargarSVG } from '../lib/exportar'
import { CuentaRegresiva, Revelar, TituloSeccion } from '../components/ui'

const PALETA = [
  ['Fucsia feria', '#FF2D87', 'Energía, música y celebración'],
  ['Naranja atardecer', '#FF7A1A', 'Hípico, rodeo, calidez del Pacífico'],
  ['Sol de enero', '#FFC93C', 'Acentos, botones, destellos'],
  ['Turquesa Monterrico', '#00C2B2', 'Playa, frescura, deportes'],
  ['Azul escudo', '#2E7BFF', 'Institucional, continuidad con 2026'],
  ['Morado nocturno', '#7B3FF2', 'Fe, profundidad, extrusiones 3D'],
  ['Noche Taxifer', '#0A1033', 'Fondo principal y contornos'],
  ['Crema papel', '#FFF6EA', 'Fondo claro, revista'],
] as const

function Swatch({ nombre, hex, uso }: { nombre: string; hex: string; uso: string }) {
  const [ok, setOk] = useState(false)
  const claro = ['#FFC93C', '#00C2B2', '#FFF6EA'].includes(hex)
  return (
    <button
      onClick={() => {
        navigator.clipboard?.writeText(hex)
        setOk(true)
        setTimeout(() => setOk(false), 1200)
      }}
      className="group text-left rounded-3xl overflow-hidden ring-1 ring-white/10 bg-noche-2 transition-transform hover:-translate-y-1"
    >
      <div className={`h-28 p-4 flex items-start justify-end ${claro ? 'text-noche' : 'text-white'}`} style={{ background: hex }}>
        {ok ? <Check size={18} /> : <Copy size={18} className="opacity-0 group-hover:opacity-80 transition-opacity" />}
      </div>
      <div className="p-4">
        <div className="font-display font-black">{nombre}</div>
        <div className="font-mono text-sm text-sol">{hex}</div>
        <div className="mt-1 text-sm text-white/60">{uso}</div>
      </div>
    </button>
  )
}

function TarjetaLogo({ num, nombre, desc, usos, render, principal = false, etiqueta }: { num: string; nombre: string; desc: string; usos: string; principal?: boolean; etiqueta?: string; render: (ref: RefObject<SVGSVGElement | null>, oscuro: boolean) => ReactNode }) {
  const ref = useRef<SVGSVGElement>(null)
  const [oscuro, setOscuro] = useState(true)
  const [cargando, setCargando] = useState(false)
  const archivo = `taxifer2027-v${num}`
  const hacer = async (fn: () => Promise<void>) => {
    setCargando(true)
    try { await fn() } finally { setCargando(false) }
  }
  return (
    <article className={`rounded-[2rem] overflow-hidden bg-noche-2 ${principal ? 'ring-4 ring-sol shadow-[0_30px_60px_rgba(255,201,60,0.15)] lg:grid lg:grid-cols-[1.3fr_1fr]' : 'ring-1 ring-white/10'}`}>
      <div className={`relative p-4 sm:p-6 transition-colors duration-500 ${oscuro ? 'bg-[radial-gradient(circle_at_50%_30%,#1f2870,#0a1033)]' : 'bg-crema'}`}>
        {principal ? (
          <span className="absolute left-4 top-4 rounded-full bg-sol px-4 py-1.5 font-display font-black text-xs uppercase tracking-widest text-noche">★ Logo principal</span>
        ) : (
          <span className={`absolute left-5 top-5 font-display font-black text-sm ${oscuro ? 'text-white/40' : 'text-noche/40'}`}>{etiqueta ?? `V${num} · alternativa`}</span>
        )}
        <button onClick={() => setOscuro((v) => !v)} className={`absolute right-4 top-4 rounded-full p-2.5 ${oscuro ? 'bg-white/10 text-white' : 'bg-noche/10 text-noche'}`} aria-label="Cambiar fondo">
          {oscuro ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className={`mx-auto aspect-square flex items-center justify-center ${principal ? 'max-w-xl' : 'max-w-md'}`}>{render(ref, oscuro)}</div>
      </div>
      <div className={`p-6 sm:p-8 ${principal ? 'lg:self-center' : ''}`}>
        <h3 className={`font-display font-black ${principal ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{nombre}</h3>
        <p className="mt-2 text-white/75">{desc}</p>
        <p className="mt-3 text-sm text-white/55"><b className="text-white/80">Ideal para:</b> {usos}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <button disabled={cargando} onClick={() => hacer(() => descargarPNG(ref.current!, archivo))} className="inline-flex items-center gap-2 rounded-full bg-sol px-5 py-2.5 font-bold text-noche disabled:opacity-50">
            <Download size={16} /> PNG transparente
          </button>
          <button disabled={cargando} onClick={() => hacer(() => descargarPNG(ref.current!, `${archivo}-fondo`, 3000, '#0A1033'))} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 font-bold disabled:opacity-50">
            <Download size={16} /> PNG con fondo
          </button>
          <button disabled={cargando} onClick={() => hacer(() => descargarSVG(ref.current!, archivo))} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 font-bold disabled:opacity-50">
            <Download size={16} /> SVG vectorial
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Marca() {
  return (
    <div className="pt-32 pb-24">
      <section className="mx-auto max-w-6xl px-4">
        <TituloSeccion etiqueta="Manual de identidad" titulo="Marca Taxifer" script="2027" />
        <p className="mx-auto -mt-4 mb-14 max-w-2xl text-center text-lg text-white/75">
          El <b className="text-sol">Sticker 3D</b> es el logo oficial de Taxifer 2027. Las otras dos versiones quedan como alternativas de archivo, por si se necesitan para piezas especiales.
        </p>

        <TarjetaLogo
            principal
            num="1"
            nombre="Sticker 3D"
            desc="Lettering script con extrusión fucsia-morado y swoosh deportivo. Nace de tus referencias de tipografía: juvenil, festivo y muy legible."
            usos="todo: web, revista, lonas, playeras, redes sociales, escenario y publicidad."
            render={(ref) => <LogoSticker ref={ref} className="w-full h-auto" />}
          />

        <h3 className="mt-20 mb-6 font-display font-black text-2xl text-white/80">Versiones alternativas</h3>
        <div className="grid gap-8 md:grid-cols-2">
          <TarjetaLogo
            num="2"
            nombre="Rueda de Chicago"
            desc="Evolución directa del logo 2026: TAXI/FER apilado, ahora con degradado de atardecer y bloque 3D, sobre la rueda de feria en colores."
            usos="portada de revista, escenario, animaciones, perfil de redes."
            render={(ref) => <LogoRueda ref={ref} className="w-full h-auto" girar />}
          />
          <TarjetaLogo
            num="3"
            nombre="Emblema de tradición"
            desc="Sello circular elegante con herradura (desfile hípico), serif italic de alto contraste y franja de tejido típico."
            usos="papelería oficial, gafetes, medallas, invitaciones de coronación."
            render={(ref) => <LogoEmblema ref={ref} className="w-full h-auto" girarAro />}
          />
        </div>
      </section>

      {/* Escudo municipal en trazo */}
      <section className="mx-auto max-w-6xl px-4 mt-28">
        <Revelar>
          <h2 className="font-display font-black text-4xl sm:text-5xl">Escudo municipal en trazo</h2>
          <p className="mt-2 max-w-2xl text-white/70">
            El escudo de la Municipalidad redibujado en una sola línea: café, jinete, maíz, ganado y playa. Se usa arriba de cada publicación, en firmas y en papelería. Cambia de color según el fondo.
          </p>
        </Revelar>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <TarjetaLogo
            num="M1"
            etiqueta="Horizontal"
            nombre="Firma horizontal"
            desc="Escudo + nombre del municipio, para encabezados de posts y documentos."
            usos="parte superior de publicaciones, banners, correos."
            render={(ref, oscuro) => <EscudoTrazo ref={ref} className="w-full h-auto" color={oscuro ? '#ffffff' : '#4a2c1a'} />}
          />
          <TarjetaLogo
            num="M2"
            etiqueta="Vertical"
            nombre="Firma vertical"
            desc="Versión centrada para cierres de video, gafetes y contraportadas."
            usos="cierre de reels, credenciales, invitaciones."
            render={(ref, oscuro) => <EscudoTrazo ref={ref} orientacion="vertical" className="w-3/4 h-auto" color={oscuro ? '#ffc93c' : '#0a1033'} />}
          />
        </div>
      </section>

      {/* Paleta */}
      <section className="mx-auto max-w-6xl px-4 mt-28">
        <Revelar>
          <h2 className="font-display font-black text-4xl sm:text-5xl">Paleta de color</h2>
          <p className="mt-2 text-white/70">Toca un color para copiar su código.</p>
          <div className="mt-8 h-4 rounded-full franja" />
        </Revelar>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {PALETA.map(([n, h, u], i) => (
            <Revelar key={h} delay={i * 50}>
              <Swatch nombre={n} hex={h} uso={u} />
            </Revelar>
          ))}
        </div>
      </section>

      {/* Tipografía */}
      <section className="mx-auto max-w-6xl px-4 mt-28">
        <Revelar>
          <h2 className="font-display font-black text-4xl sm:text-5xl">Tipografía</h2>
          <p className="mt-2 text-white/70">Cuatro familias, todas gratuitas (Google Fonts) y ya incluidas en la web.</p>
        </Revelar>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {[
            ['Kaushan Script', 'Script · acentos y emoción', 'font-script text-6xl text-fucsia', '¡Viva la feria!'],
            ['Unbounded Black', 'Display · títulos y cifras', 'font-display font-black text-5xl uppercase', 'Desfile 2027'],
            ['Fraunces Italic', 'Serif editorial · revista y frases', 'font-serif italic text-5xl text-sol', 'Con fe y tradición'],
            ['Bricolage Grotesque', 'Texto · párrafos y botones', 'font-sans text-3xl font-semibold', 'Del 11 al 16 de enero en Taxisco, Santa Rosa.'],
          ].map(([n, u, cls, ej], i) => (
            <Revelar key={n} delay={i * 60}>
              <div className="h-full rounded-3xl bg-noche-2 p-7 ring-1 ring-white/10">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-bold text-white">{n}</span>
                  <span className="text-xs uppercase tracking-widest text-white/50">{u}</span>
                </div>
                <p className={`mt-5 leading-tight ${cls}`}>{ej}</p>
                <p className="mt-4 text-white/40 text-sm">Aa Bb Cc Ññ 0123456789</p>
              </div>
            </Revelar>
          ))}
        </div>
      </section>

      {/* Aplicaciones */}
      <section className="mx-auto max-w-6xl px-4 mt-28">
        <Revelar>
          <h2 className="font-display font-black text-4xl sm:text-5xl">Aplicaciones</h2>
          <p className="mt-2 text-white/70">Ejemplos de cómo se usa la marca en redes.</p>
        </Revelar>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {/* Post cuenta regresiva */}
          <Revelar>
            <div className="aspect-square rounded-3xl overflow-hidden relative bg-[radial-gradient(120%_90%_at_50%_120%,#ff7a1a,#ff2d87_30%,#7b3ff2_55%,#0a1033_85%)] p-6 flex flex-col items-center justify-between text-center">
              <LogoSticker className="w-4/5" capas={12} />
              <div className="scale-75 -my-4"><CuentaRegresiva compacta /></div>
              <p className="font-display font-black text-sm uppercase tracking-[0.25em]">11—16 enero · Taxisco</p>
            </div>
            <p className="mt-2 text-sm text-white/60">Post 1:1 · Cuenta regresiva</p>
          </Revelar>
          {/* Post artista */}
          <Revelar delay={100}>
            <div className="aspect-square rounded-3xl overflow-hidden relative bg-noche p-6 flex flex-col justify-between">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-fucsia blur-3xl opacity-60" />
              <span className="relative self-start rounded-full bg-turquesa px-3 py-1 text-xs font-black uppercase text-noche">Confirmado</span>
              <div className="relative">
                <p className="font-script text-3xl text-sol -rotate-2">15 de enero</p>
                <p className="font-display font-black uppercase text-4xl leading-[0.9]">Los <span className="texto-atardecer">Hermanos</span> Rosario</p>
              </div>
              <div className="relative flex items-center justify-between">
                <LogoSticker className="h-14 w-auto" capas={8} iglesia={false} />
                <span className="text-xs text-white/60">Estadio Municipal</span>
              </div>
            </div>
            <p className="mt-2 text-sm text-white/60">Post 1:1 · Anuncio de artista</p>
          </Revelar>
          {/* Historia vertical */}
          <Revelar delay={200}>
            <div className="mx-auto aspect-[9/16] h-full max-h-[26rem] rounded-3xl overflow-hidden relative bg-crema text-noche p-5 flex flex-col items-center justify-between text-center">
              <div className="h-2 w-full franja rounded-full" />
              <p className="font-display font-black uppercase text-2xl leading-none mt-2">Desfile<br /><span className="font-script font-normal normal-case text-naranja text-4xl">Hípico</span></p>
              <LogoSticker className="w-full" capas={10} />
              <p className="text-xs font-bold">Domingo 10 · 10:00 a. m.</p>
            </div>
            <p className="mt-2 text-sm text-white/60 text-center">Historia 9:16</p>
          </Revelar>
        </div>
      </section>

      {/* Referencia */}
      <section className="mx-auto max-w-6xl px-4 mt-28">
        <Revelar>
          <div className="grid items-center gap-8 rounded-[2rem] bg-noche-2 p-8 ring-1 ring-white/10 md:grid-cols-[220px_1fr]">
            <img src="/logo-taxifer-2026.jpg" alt="Logo Taxifer 2026" className="w-full rounded-2xl" />
            <div>
              <h3 className="font-display font-black text-2xl">De 2026 a 2027</h3>
              <p className="mt-2 text-white/70">
                Conservamos lo que la gente ya reconoce — el nombre apilado TAXI/FER, la rueda de feria y el jinete — y lo llevamos a una identidad más colorida, con tipografía de autor y volumen 3D real, lista para pantallas y animación.
              </p>
            </div>
          </div>
        </Revelar>
      </section>
    </div>
  )
}
