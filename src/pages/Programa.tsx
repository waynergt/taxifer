import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CalendarPlus, Church, Clock, MapPin, Star, Ticket } from 'lucide-react'
import { CATEGORIAS, EVENTOS, FECHAS, FERIA, HAY_PENDIENTES, IMAGENES_GENERAL, descargarICS, hora12, infoDia, type Categoria } from '../data/feria'
import { PapelPicado, TituloSeccion } from '../components/ui'
import { CambioPrograma } from '../components/CambioPrograma'
import GaleriaInvitaciones, { VisorInvitacion } from '../components/Invitaciones'

export default function Programa() {
  const [params, setParams] = useSearchParams()
  const dia = params.get('dia') ?? 'todos'
  const cat = (params.get('cat') ?? 'todas') as Categoria | 'todas'

  const set = (k: string, v: string) => {
    const p = new URLSearchParams(params)
    if (v === 'todos' || v === 'todas') p.delete(k)
    else p.set(k, v)
    setParams(p, { replace: true })
  }

  const [invitacion, setInvitacion] = useState<string | null>(null)
  const tira = useRef<HTMLDivElement>(null)
  useEffect(() => {
    tira.current?.querySelector('[data-activo="1"]')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
  }, [dia])

  const filtrados = useMemo(
    () => EVENTOS.filter((e) => (dia === 'todos' || e.fecha === dia) && (cat === 'todas' || e.categoria === cat)),
    [dia, cat],
  )
  const porDia = FECHAS.map((f) => [f, filtrados.filter((e) => e.fecha === f)] as const).filter(([, l]) => l.length)

  return (
    <div className="bg-crema text-noche min-h-screen">
      {/* Encabezado */}
      <header className="relative overflow-hidden bg-noche text-white pt-[calc(8.1vw+7rem)] sm:pt-[calc(8.1vw+8.5rem)] pb-24 grano">
        <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_80%_120%,#ff2d87,transparent_60%),radial-gradient(70%_60%_at_0%_100%,#00c2b2,transparent_60%)] opacity-70" />
        <PapelPicado className="absolute inset-x-0 top-16 sm:top-20" cantidad={12} />
        <div className="relative mx-auto max-w-5xl px-4 text-center">
          <p className="font-script text-4xl sm:text-5xl text-sol -rotate-3 anim-pop">Programa de</p>
          <h1 className="font-display font-black uppercase text-[min(10.2vw,6rem)] tracking-tight leading-[0.9] anim-entrar">Actividades</h1>
          <p className="mt-5 text-lg text-white/80">{FERIA.fechasTexto} · Taxisco, Santa Rosa</p>
          {HAY_PENDIENTES && (
            <p className="mt-4 inline-block rounded-full bg-sol/15 px-4 py-2 text-sm text-sol ring-1 ring-sol/40">
              Las actividades marcadas “Por confirmar” pueden cambiar
            </p>
          )}
          <CambioPrograma />
        </div>
      </header>

      {/* Selector de días (pegajoso) */}
      <div className="sticky top-16 sm:top-20 z-30 -mt-10">
        <div className="mx-auto max-w-5xl px-4">
          <div className="rounded-3xl bg-white/90 backdrop-blur-xl p-2 shadow-[0_16px_40px_rgba(10,16,51,0.18)] ring-1 ring-noche/10">
            <div ref={tira} className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
              <button onClick={() => set('dia', 'todos')} className={`shrink-0 rounded-2xl px-4 py-2 font-display font-black text-sm transition-all ${dia === 'todos' ? 'bg-noche text-white' : 'hover:bg-noche/5'}`}>
                Todos
              </button>
              {FECHAS.map((f) => {
                const d = infoDia(f)
                const activo = dia === f
                const es15 = d.num === 15
                return (
                  <button key={f} data-activo={activo ? '1' : '0'} onClick={() => set('dia', f)} className={`shrink-0 w-16 rounded-2xl py-1.5 text-center transition-all ${activo ? (es15 ? 'bg-fucsia text-white' : 'bg-noche text-white') : es15 ? 'ring-2 ring-fucsia/60 hover:bg-fucsia/10' : 'hover:bg-noche/5'}`}>
                    <div className="text-[0.65rem] font-bold uppercase tracking-wider opacity-70">{d.corto}</div>
                    <div className="font-display font-black text-xl leading-none">{d.num}</div>
                  </button>
                )
              })}
            </div>
          </div>
          {/* categorías */}
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            <button onClick={() => set('cat', 'todas')} className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-black uppercase tracking-wider ring-1 ring-noche/15 ${cat === 'todas' ? 'bg-noche text-white' : 'bg-white'}`}>
              Todo
            </button>
            {(Object.keys(CATEGORIAS) as Categoria[]).map((k) => {
              const c = CATEGORIAS[k]
              const activo = cat === k
              return (
                <button key={k} onClick={() => set('cat', activo ? 'todas' : k)} className="shrink-0 rounded-full px-3.5 py-1.5 text-xs font-black uppercase tracking-wider ring-1 ring-noche/15 transition-all" style={activo ? { background: c.color, color: c.texto } : { background: '#fff' }}>
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: c.color }} />
                  {c.nombre}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Línea de tiempo */}
      <section className="mx-auto max-w-5xl px-4 py-14">
        {porDia.length === 0 && <p className="text-center text-noche/60 py-20">No hay actividades con ese filtro.</p>}
        {porDia.map(([f, lista]) => {
          const d = infoDia(f)
          const es15 = d.num === 15
          return (
            <div key={f} className="relative grid gap-6 md:grid-cols-[180px_1fr] mb-14 anim-entrar">
              <div className="md:sticky md:top-56 self-start">
                <div className={`inline-flex md:flex md:flex-col items-baseline md:items-start gap-3 md:gap-0 rounded-3xl px-5 py-4 ${es15 ? 'bg-gradient-to-br from-fucsia to-morado text-white' : 'bg-noche text-white'}`}>
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-sol">{d.dia}</span>
                  <span className="font-display font-black text-6xl leading-none">{d.num}</span>
                  <span className="text-sm font-bold opacity-80">de enero</span>
                </div>
                {es15 && <p className="mt-3 font-script text-3xl text-fucsia -rotate-3">¡El mero día!</p>}
              </div>

              <ol className="relative space-y-4 border-l-4 border-dashed border-noche/15 pl-6">
                {lista.map((e) => {
                  const c = CATEGORIAS[e.categoria]
                  return (
                    <li key={e.id} className="relative">
                      <span className="absolute -left-[2.15rem] top-6 h-5 w-5 rounded-full ring-4 ring-crema" style={{ background: c.color }} />
                      <article className={`group rounded-3xl bg-white p-5 sm:p-6 ring-1 ring-noche/10 transition-all hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(10,16,51,0.12)] ${e.destacado ? 'shadow-[0_6px_0_var(--c)]' : ''}`} style={{ ['--c' as string]: c.color }}>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-noche px-3 py-1 text-sm font-bold text-white">
                            <Clock size={14} /> {hora12(e.hora)}
                          </span>
                          <span className="rounded-full px-3 py-1 text-xs font-black uppercase tracking-wider" style={{ background: c.color, color: c.texto }}>{c.nombre}</span>
                          {e.destacado && <span className="inline-flex items-center gap-1 rounded-full bg-sol px-3 py-1 text-xs font-black uppercase text-noche"><Star size={12} fill="currentColor" /> Destacado</span>}
                          <span className={`ml-auto text-xs font-bold ${e.confirmado ? 'text-[#00796f]' : 'text-noche/55'}`}>{e.confirmado ? '● Confirmado' : '○ Por confirmar'}</span>
                        </div>
                        <div className="flex gap-4 sm:gap-6">
                        <div className="min-w-0 grow">
                        <h3 className="mt-3 font-display font-black text-xl sm:text-2xl leading-tight">{e.titulo}</h3>
                        {e.detalle && <p className="mt-2 text-noche/70">{e.detalle}</p>}
                        {e.etiquetas && (
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {e.etiquetas.map((t) => <li key={t} className="rounded-lg bg-sol/35 px-2.5 py-1 text-sm font-bold">{t}</li>)}
                          </ul>
                        )}
                        </div>
                        {e.invitacion && (
                          <button onClick={() => setInvitacion(e.invitacion!)} aria-label={`Ver invitación: ${e.titulo}`} className="mt-3 w-20 shrink-0 self-start sm:w-28">
                            <img src={`/invitaciones/${e.invitacion}.webp`} alt="" loading="lazy" width={1080} height={1350} className="h-auto w-full rounded-xl transition-transform hover:scale-105" />
                          </button>
                        )}
                        </div>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          <p className="flex items-center gap-1.5 text-noche/70"><MapPin size={16} className="shrink-0" style={{ color: c.color }} /> {e.lugar}</p>
                          <div className="flex flex-wrap gap-2">
                          {e.boletos && (
                            <a href={e.boletos.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-fucsia px-4 py-2 text-sm font-bold text-white">
                              <Ticket size={16} /> {e.boletos.texto}
                            </a>
                          )}
                          <button onClick={() => descargarICS(e)} className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ring-1 ring-noche/15 hover:bg-noche hover:text-white transition-colors">
                            <CalendarPlus size={16} /> Agendar
                          </button>
                          </div>
                        </div>
                      </article>
                    </li>
                  )
                })}
                {(cat === 'todas' || cat === 'fe') && (
                  <li>
                    <Link to={`/programa-religioso#dia-${d.num}`} className="inline-flex items-center gap-2 py-2 font-bold text-[#5b2bd0] underline underline-offset-4">
                      <Church size={18} className="shrink-0" aria-hidden /> Eucaristías del {d.dia.toLowerCase()} {d.num}
                    </Link>
                  </li>
                )}
              </ol>
            </div>
          )
        })}
      </section>
      <section className="bg-noche py-20 text-white sm:py-24">
        <div className="px-4"><TituloSeccion etiqueta="Programa general" titulo="Para" script="compartir" /></div>
        <GaleriaInvitaciones lista={IMAGENES_GENERAL} />
      </section>
      {invitacion && <VisorInvitacion archivo={invitacion} onCambiar={setInvitacion} onCerrar={() => setInvitacion(null)} />}
    </div>
  )
}
