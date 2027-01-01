import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CalendarDays, Church, Crown, Download, Flag, MapPin, Music, Sparkles, Ticket, Trophy, Waves, Coffee, Wheat } from 'lucide-react'
import LogoSticker from '../components/logos/LogoSticker'
import { Confeti, CuentaRegresiva, Inclinar, Marquesina, PapelPicado, Revelar, TituloSeccion } from '../components/ui'
import GaleriaInvitaciones from '../components/Invitaciones'
import { PARROQUIA } from '../data/religioso'
import { EVENTOS, FECHAS, FERIA, CATEGORIAS, HAY_PENDIENTES, infoDia, hora12 } from '../data/feria'
import type { ReactNode } from 'react'

export function Herradura({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="-60 -100 120 120" className={className} aria-hidden>
      <path d="M-40 -80 L-40 -30 A40 40 0 0 0 40 -30 L40 -80" fill="none" stroke="currentColor" strokeWidth="22" strokeLinecap="round" />
      {[-40, 40].flatMap((x) => [-66, -46].map((y) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" fill="#0a1033" />))}
    </svg>
  )
}

export default function Inicio() {

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative min-h-[100svh] overflow-hidden grano">
        {/* cielo de atardecer → noche */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_110%,#ff7a1a_0%,#ff2d87_22%,#7b3ff2_45%,#141b4d_70%,#0a1033_100%)]" />
        <div className="absolute left-1/2 top-[62%] -translate-x-1/2 w-[70vmax] h-[70vmax] rounded-full bg-sol/30 blur-[120px] anim-brillo" />

        {/* rueda gigante de fondo */}
        <div className="absolute -right-[22vmax] -bottom-[18vmax] w-[70vmax] opacity-35 pointer-events-none">
          <LogoRuedaSoloRueda />
        </div>
        <div className="absolute -left-[26vmax] top-[10vh] w-[46vmax] opacity-20 pointer-events-none">
          <LogoRuedaSoloRueda lento />
        </div>

        <Confeti />
        <PapelPicado className="absolute inset-x-0 top-16 sm:top-20 z-10" cantidad={14} />

        <div className="relative z-20 mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-4 pt-[calc(8.1vw+7rem)] sm:pt-[calc(8.1vw+8.5rem)] pb-20 text-center">
          <p className="anim-entrar inline-flex items-center gap-2 rounded-full bg-noche/60 px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-sol ring-1 ring-sol/40 backdrop-blur">
            <Sparkles size={16} /> Feria Titular de Taxisco
          </p>

          <Inclinar className="w-full max-w-xl mt-2 anim-pop">
            <LogoSticker className="w-full h-auto drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]" />
          </Inclinar>

          <p className="anim-entrar mt-2 font-serif italic text-xl sm:text-3xl text-white/90" style={{ animationDelay: '300ms' }}>
            {FERIA.lema}
          </p>

          <div className="anim-entrar mt-6 flex flex-wrap justify-center gap-3 text-sm sm:text-base font-bold" style={{ animationDelay: '450ms' }}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-noche shadow-[0_4px_0_#ff2d87]">
              <CalendarDays size={18} className="text-fucsia" /> {FERIA.fechasTexto}
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-noche shadow-[0_4px_0_#00c2b2]">
              <MapPin size={18} className="text-turquesa" /> Taxisco, Santa Rosa
            </span>
          </div>
          {HAY_PENDIENTES && (
            <p className="mt-3 text-xs text-white/60">Ya hay actividades confirmadas del 11 al 16 de enero</p>
          )}

          <div className="anim-entrar mt-10" style={{ animationDelay: '600ms' }}>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-white/80">Faltan para que empiece la feria</p>
            <CuentaRegresiva />
          </div>

          <div className="anim-entrar mt-10 flex flex-col sm:flex-row gap-4" style={{ animationDelay: '750ms' }}>
            <Link to="/programa" className="group inline-flex items-center justify-center gap-2 rounded-full bg-sol px-8 py-4 font-display font-black text-noche shadow-[0_6px_0_#c98a00] transition-transform hover:-translate-y-1 active:translate-y-1 active:shadow-none">
              Ver programa <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/revista" className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-8 py-4 font-display font-black ring-2 ring-white/30 backdrop-blur transition-colors hover:bg-white/20">
              <BookOpen /> Revista digital
            </Link>
          </div>
        </div>
      </section>

      {/* ================= MARQUESINA ================= */}
      <div className="relative z-10 -mt-8 -rotate-2 bg-fucsia py-4 text-2xl sm:text-4xl shadow-2xl">
        <Marquesina items={['Los Hermanos Rosario', 'Desfile hípico', 'Banda Vega', 'Rodeos MTN', 'Luz Alvarado', 'FM de Zacapa', 'Ecos Manzaneros', 'Sonora Sensación', 'Los Jhosse Lora', 'Lalo Tzul', 'Tradiciones taxistecas']} />
      </div>
      <div className="relative -mt-2 rotate-1 bg-sol py-3 text-xl sm:text-2xl text-noche">
        <Marquesina items={['Taxifer 2027', '11 — 16 de enero', 'Taxisco, Santa Rosa', '¡Te esperamos!']} />
      </div>

      <VideoMuyPronto />

      {/* ================= 15 DE ENERO · CONCIERTO ================= */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[conic-gradient(from_200deg_at_50%_0%,#0a1033,#7b3ff2_20%,#0a1033_35%,#ff2d87_55%,#0a1033_70%)] opacity-40" />
        <div className="relative mx-auto max-w-6xl px-4">
          <Revelar>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-noche ring-1 ring-white/10 shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
              {/* reflectores */}
              <div className="absolute -top-20 left-[15%] h-[140%] w-40 rotate-[18deg] bg-gradient-to-b from-sol/40 to-transparent blur-2xl anim-brillo" />
              <div className="absolute -top-20 right-[15%] h-[140%] w-40 -rotate-[18deg] bg-gradient-to-b from-fucsia/50 to-transparent blur-2xl anim-brillo" style={{ animationDelay: '-2s' }} />
              <div className="relative grid items-center md:grid-cols-2 gap-10 p-8 sm:p-14">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-turquesa px-4 py-1.5 text-xs font-black uppercase tracking-[0.2em] text-noche">
                    <span className="h-2 w-2 rounded-full bg-noche animate-pulse" /> Confirmado
                  </span>
                  <p className="mt-6 font-script text-4xl sm:text-5xl text-sol -rotate-2">El mero día · 15 de enero</p>
                  <h2 className="mt-3 font-display font-black uppercase leading-[0.88] text-[min(2.3rem,9.4vw)] sm:text-6xl md:text-[2.6rem] lg:text-6xl tracking-tight">
                    Los<br />
                    <span className="texto-atardecer">Hermanos</span><br />
                    Rosario
                  </h2>
                  <p className="mt-6 max-w-md text-lg text-white/80">
                    Concierto internacional, alternando con <b className="text-white">Banda Vega</b> y <b className="text-white">Luz Alvarado</b>. ¡Prepara los pasos!
                  </p>
                  <p className="mt-6 font-bold">Viernes 15 de enero · 8:00 p. m.<span className="block font-normal text-white/70">Estadio Municipal</span></p>
                  <dl className="mt-5 flex flex-wrap gap-3">
                    {[['Mesa VIP', 'Q500'], ['General gradas', 'Q250']].map(([a, b]) => (
                      <div key={a} className="rounded-2xl bg-white/10 px-5 py-3">
                        <dt className="text-sm text-white/70">{a}</dt>
                        <dd className="font-display text-2xl font-black text-sol">{b}</dd>
                      </div>
                    ))}
                  </dl>
                  <a href="https://tuboleto.com" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-sol px-7 py-3.5 font-display font-black text-noche shadow-[0_6px_0_#c98a00] transition-transform hover:-translate-y-1">
                    <Ticket size={20} /> Comprar boletos
                  </a>
                  <p className="mt-4 text-sm text-white/60">En tuboleto.com y en la Municipalidad de Taxisco</p>
                </div>
                <div className="relative">
                  <div className="absolute inset-x-[8%] bottom-0 aspect-square rounded-full bg-gradient-to-br from-sol via-naranja to-fucsia" />
                  <img src="/eventos/hermanos-rosario.webp" alt="Los Hermanos Rosario" width={937} height={801} loading="lazy" className="relative h-auto w-full" />
                </div>
              </div>
            </div>
          </Revelar>
        </div>
      </section>

      {/* ================= DESFILE HÍPICO ================= */}
      <section className="relative bg-crema text-noche py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-3 franja" />
        <div className="absolute -left-24 top-1/2 -translate-y-1/2 text-naranja opacity-15 w-[40rem]">
          <Herradura className="w-full" />
        </div>
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
          <Revelar>
            <span className="inline-block rounded-full bg-noche px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-sol">El orgullo de Taxisco</span>
            <h2 className="mt-5 font-display font-black text-5xl sm:text-7xl leading-[0.9] tracking-tight">
              Desfile<br /><span className="font-script font-normal text-naranja text-6xl sm:text-8xl">Hípico</span>
            </h2>
            <p className="mt-6 text-lg text-noche/75 max-w-md leading-relaxed">
              Caballos de paso, sombreros, monturas finas y el sonido de los cascos en las calles. Sale de El Trébol (La Crucita) y termina frente a la escuela federal.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3 max-w-md">
              {[
                ['13', 'miércoles, enero'],
                ['10:00', 'a. m.'],
                ['2 km', 'de recorrido'],
              ].map(([a, b]) => (
                <div key={a} className="rounded-2xl bg-white p-4 shadow-[0_5px_0_#ff7a1a] ring-1 ring-noche/10">
                  <div className="font-display font-black text-2xl">{a}</div>
                  <div className="text-xs font-bold uppercase tracking-wider text-noche/60">{b}</div>
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-md text-noche/75">
              <b className="text-noche">Cuadras y caballistas:</b> confirmen su participación al <a href="tel:+50255254914" className="whitespace-nowrap font-bold underline underline-offset-4">5525 4914</a>. No se permiten armas largas.
            </p>
          </Revelar>
          <Revelar delay={150}>
            <Link to="/programa?cat=hipico" className="group block">
              <img src="/invitaciones/13-desfile-hipico.webp" alt="Invitación al Desfile Hípico, miércoles 13 de enero, 10:00 a. m., salida en El Trébol (La Crucita)" width={1080} height={1350} loading="lazy" className="mx-auto h-auto w-full max-w-md rounded-[2rem] shadow-[0_24px_50px_rgba(10,16,51,0.3)] transition-transform group-hover:-translate-y-1" />
            </Link>
          </Revelar>
        </div>
        <div className="relative mx-auto mt-20 max-w-6xl px-4 text-center">
          <Revelar>
            <h3 className="font-display text-4xl font-black leading-[0.95] tracking-tight sm:text-5xl">
              Prepárate
              <span className="mt-1 block -rotate-2 font-script text-5xl font-normal text-naranja sm:text-6xl">para el desfile</span>
            </h3>
          </Revelar>
          <VideoFeria nombre="desfile-hipico" descripcion="Video de invitación al Desfile Hípico Taxifer 2027: miércoles 13 de enero, 10:00 a. m., de El Trébol (La Crucita) a la Escuela Federal" boton="bg-noche text-white" />
        </div>
        <div className="relative mx-auto mt-20 max-w-6xl px-4 text-center">
          <Revelar>
            <h3 className="font-display text-4xl font-black leading-[0.95] tracking-tight sm:text-5xl">
              ¿Por dónde
              <span className="mt-1 block -rotate-2 font-script text-5xl font-normal text-naranja sm:text-6xl">pasa el desfile?</span>
            </h3>
          </Revelar>
          <VideoFeria nombre="recorrido-hipico" descripcion="Video con el mapa del recorrido del Desfile Hípico: inicio en El Trébol (La Crucita), iglesia parroquial, Municipalidad, Mercado Municipal, Colonia Castillo, Centro de Salud y fin en la Escuela Federal" boton="bg-noche text-white" />
          <Revelar>
            <ol className="mt-12 text-left grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
              {['El Trébol (La Crucita)', 'Calle principal hacia barrio El Calvario', 'Colonia Castillo', 'Escuela federal'].map((t, i, l) => (
                <li key={t} className="flex items-center gap-3">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full font-display font-black ${i === 0 || i === l.length - 1 ? 'bg-sol' : 'bg-noche text-white'}`}>{i === l.length - 1 ? <Flag size={18} /> : i + 1}</span>
                  <span className="font-bold leading-snug">{t}</span>
                </li>
              ))}
            </ol>
          </Revelar>
        </div>
      </section>

      {/* ================= RODEO · VIDEO ================= */}
      <section className="relative overflow-hidden bg-naranja py-24 text-noche sm:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
          <Revelar>
            <p className="-rotate-2 font-script text-5xl text-white drop-shadow-[2px_3px_0_#0a1033]">La leyenda del</p>
            <h2 className="mt-1 font-display text-6xl font-black uppercase leading-none tracking-tight sm:text-7xl">Rodeo</h2>
            <p className="mt-6 max-w-md text-lg font-semibold">Rodeos MTN y Ganadería FJB, dos tardes seguidas en Taxisco.</p>
            <p className="mt-6 font-display text-2xl font-black leading-snug">Miércoles 13 y jueves 14<br />5:00 p. m.</p>
            <p className="mt-2 text-lg">Coliseo Municipal</p>
            <a href="/videos/rodeo-mtn-fjb.mp4" download="taxifer2027-rodeo-13-y-14-enero.mp4" className="mt-8 inline-flex items-center gap-2 rounded-full bg-noche px-7 py-3.5 font-bold text-white transition-transform hover:-translate-y-1">
              <Download size={20} /> Descargar video
            </a>
          </Revelar>
          <Revelar delay={150}>
            <video controls playsInline preload="none" poster="/videos/rodeo-mtn-fjb.webp" width={720} height={1280} aria-label="Video de invitación al rodeo, 13 y 14 de enero, 5:00 p. m., Coliseo Municipal" className="mx-auto h-auto max-h-[85svh] w-auto max-w-full rounded-3xl bg-noche shadow-[0_24px_50px_rgba(10,16,51,0.35)]">
              <source src="/videos/rodeo-mtn-fjb.mp4" type="video/mp4" />
            </video>
          </Revelar>
        </div>
      </section>

      {/* ================= PROGRAMA EN BREVE ================= */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4">
          <TituloSeccion etiqueta="6 días de fiesta" titulo="Así se vive" script="la feria" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {FECHAS.map((f, i) => {
              const d = infoDia(f)
              const evs = EVENTOS.filter((e) => e.fecha === f)
              const principal = evs.find((e) => e.destacado) ?? evs[0]
              const cat = CATEGORIAS[principal.categoria]
              const es15 = d.num === 15
              return (
                <Revelar key={f} delay={i * 70}>
                  <Link to={`/programa?dia=${f}`} className={`group block h-full rounded-3xl p-5 transition-all hover:-translate-y-2 ${es15 ? 'bg-gradient-to-br from-fucsia to-morado ring-4 ring-sol' : 'bg-white/5 ring-1 ring-white/10 hover:bg-white/10'}`}>
                    <div className="flex items-baseline justify-between">
                      <span className="font-display font-black text-5xl">{d.num}</span>
                      <span className="text-xs font-bold uppercase tracking-widest text-white/70">{d.corto}</span>
                    </div>
                    <span className="mt-3 inline-block rounded-full px-2.5 py-1 text-[0.65rem] font-black uppercase tracking-wider" style={{ background: cat.color, color: cat.texto }}>
                      {cat.nombre}
                    </span>
                    <p className="mt-2 font-bold leading-snug">{principal.titulo}</p>
                    <p className="mt-1 text-sm text-white/60">{hora12(principal.hora)} {evs.length > 1 && `· +${evs.length - 1} más`}</p>
                  </Link>
                </Revelar>
              )
            })}
          </div>
          <div className="mt-10 text-center">
            <Link to="/programa" className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-display font-black text-noche shadow-[0_6px_0_#ff2d87] hover:-translate-y-1 transition-transform">
              Programa completo <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= PROGRAMA RELIGIOSO ================= */}
      <section className="relative overflow-hidden bg-crema py-24 text-noche sm:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
          <Revelar>
            <h2>
              <span className="block -rotate-2 font-script text-5xl text-morado sm:text-6xl">Programa </span>
              <span className="mt-1 block font-display text-[min(3rem,11.5vw)] font-black uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">Religioso</span>
            </h2>
            <p className="mt-6 max-w-md text-lg">Del 1 al 16 de enero, en honor al <b>{PARROQUIA.honor}</b>.</p>
            <ol className="mt-6 divide-y divide-noche/15">
              {EVENTOS.filter((e) => ['inauguracion', 'procesion-12', 'misa-solemne', 'procesion-15'].includes(e.id)).map((e) => (
                <li key={e.id} className="grid grid-cols-[6rem_1fr] gap-4 py-4">
                  <span className="font-display font-black leading-tight text-[#5b2bd0]">{infoDia(e.fecha).corto} {infoDia(e.fecha).num}<span className="block whitespace-nowrap font-sans text-sm font-bold">{hora12(e.hora)}</span></span>
                  <b className="leading-snug">{e.titulo}</b>
                </li>
              ))}
            </ol>
            <Link to="/programa-religioso" className="mt-8 inline-flex items-center gap-2 rounded-full bg-morado px-8 py-4 font-display font-black text-white shadow-[0_6px_0_#3d1a8f] transition-transform hover:-translate-y-1">
              Ver día por día <ArrowRight />
            </Link>
          </Revelar>
          <Revelar delay={150}>
            <Link to="/programa-religioso" className="group block">
              <img src="/invitaciones/programa-religioso-0-portada.webp" alt="Programa religioso, del 1 al 16 de enero, Parroquia San Miguel Arcángel" width={1000} height={1250} loading="lazy" className="mx-auto h-auto w-full max-w-md rounded-[2rem] shadow-[0_24px_50px_rgba(10,16,51,0.3)] transition-transform group-hover:-translate-y-1" />
            </Link>
          </Revelar>
        </div>
      </section>

      {/* ================= 16 DE ENERO · TAXISTECOS AUSENTES ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cielo to-[#1f2870] py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 md:grid-cols-2">
          <Revelar>
            <img src="/eventos/taxistecos-ausentes.webp" alt="Taxistecos Ausentes" width={600} height={240} loading="lazy" className="h-auto w-72 -rotate-2 rounded-3xl bg-white p-4 shadow-[6px_7px_0_#0a1033]" />
            <p className="mt-8 -rotate-2 font-script text-4xl text-sol">Sábado 16 de enero</p>
            <h2 className="mt-2 font-display text-4xl font-black leading-[0.95] tracking-tight sm:text-5xl">Primer Desfile de las Tradiciones Taxistecas</h2>
            <p className="mt-6 max-w-md text-lg text-white/85">
              Un día para los que están lejos y para los que vuelven a casa, organizado con cariño por los Taxistecos Ausentes. Con David Humberto Ordóñez, “El Beto, el Mariachi”, y Marcela Lemus.
            </p>
          </Revelar>
          <Revelar delay={150}>
            <ol className="divide-y divide-white/20">
              {EVENTOS.filter((e) => e.fecha === '2027-01-16').map((e) => (
                <li key={e.id} className="grid grid-cols-[6.5rem_1fr] gap-4 py-5 sm:grid-cols-[8rem_1fr]">
                  <span className="font-display font-black text-sol">{hora12(e.hora)}</span>
                  <span>
                    <b className="block text-lg leading-snug">{e.titulo}</b>
                    <span className="text-white/75">{e.lugar}{e.etiquetas && ` · ${e.etiquetas.join(' · ')}`}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Revelar>
        </div>
      </section>

      {/* ================= INVITACIONES ================= */}
      <section className="py-24 sm:py-32">
        <div className="px-4"><TituloSeccion etiqueta="Para compartir" titulo="Invita" script="a tu gente" /></div>
        <GaleriaInvitaciones />
      </section>

      {/* ================= ACTIVIDADES ================= */}
      <section className="relative pb-24 sm:pb-32">
        <div className="mx-auto max-w-6xl px-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {([
            [<Crown key="c" />, 'Coronación', 'Señoritas Taxifer 2027 y baile con la Sonora Sensación, entrada gratis', 'from-sol to-naranja', 'text-noche'],
            [<Church key="ch" />, 'Fe y tradición', 'Procesiones, alborada y Santa Eucaristía', 'from-morado to-cielo', 'text-white'],
            [<Trophy key="t" />, 'Deportes', 'Copa 12, fútbol U12 y U14, tiro con arco y baloncesto', 'from-turquesa to-cielo', 'text-noche'],
            [<Music key="b" />, 'Bailes', 'Ecos Manzaneros y FM de Zacapa, entrada gratis', 'from-fucsia to-naranja', 'text-white'],
          ] as [ReactNode, string, string, string, string][]).map(([icono, t, d, grad, txt], i) => (
            <Revelar key={t} delay={i * 90}>
              <div className={`h-full rounded-3xl bg-gradient-to-br ${grad} ${txt} p-6 transition-transform hover:-rotate-1 hover:scale-[1.02]`}>
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/25">{icono}</div>
                <h3 className="mt-6 font-display font-black text-2xl">{t}</h3>
                <p className="mt-1 opacity-85">{d}</p>
              </div>
            </Revelar>
          ))}
        </div>
      </section>

      {/* ================= TAXISCO ================= */}
      <section className="relative bg-noche-2 py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-turquesa/20 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4">
          <TituloSeccion etiqueta="Nuestra tierra" titulo="Orgullo" script="taxisteco" />
          <div className="grid gap-4 md:grid-cols-4">
            {[
              [<Waves key="w" />, 'Playas del Pacífico', 'Monterrico, sus atardeceres, manglares y tortugas marinas.', '#00c2b2'],
              [<Herradura key="h" className="h-6 w-6" />, 'Tradición ganadera', 'Jinetes, ganado y la herencia del campo santarroseño.', '#ff7a1a'],
              [<Coffee key="c" />, 'Café y cosecha', 'La riqueza de nuestra tierra, presente en el escudo municipal.', '#ff2d87'],
              [<Wheat key="m" />, 'Maíz y lácteos', 'Quesos, crema y la cocina de siempre en cada comedor de feria.', '#ffc93c'],
            ].map(([ic, t, d, c], i) => (
              <Revelar key={String(t)} delay={i * 80}>
                <div className="group h-full rounded-3xl bg-noche p-6 ring-1 ring-white/10 transition-all hover:ring-2" style={{ ['--tw-ring-color' as string]: c as string }}>
                  <div className="grid h-14 w-14 place-items-center rounded-2xl text-noche transition-transform group-hover:rotate-6" style={{ background: c as string }}>{ic}</div>
                  <h3 className="mt-5 font-display font-black text-xl">{t}</h3>
                  <p className="mt-2 text-white/70">{d}</p>
                </div>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      {/* ================= REVISTA CTA ================= */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 md:grid-cols-2">
          <Revelar>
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
          </Revelar>
          <Revelar delay={150}>
            <TituloSeccionIzq />
            <p className="mt-6 text-lg text-white/75 max-w-md">
              Historia, fe, el desfile hípico, la reina, el programa completo y el gran concierto. Hojéala como una revista de verdad, desde tu teléfono.
            </p>
            <Link to="/revista" className="mt-8 inline-flex items-center gap-2 rounded-full bg-fucsia px-8 py-4 font-display font-black shadow-[0_6px_0_#9b1452] hover:-translate-y-1 transition-transform">
              <BookOpen /> Abrir revista
            </Link>
          </Revelar>
        </div>
      </section>
    </>
  )
}

/** Video de la feria: vertical en celular y horizontal en pantallas anchas (se decide al abrir la página, para no cortar el video al girar el teléfono).
    Usa public/videos/<nombre>-vertical y <nombre>-horizontal, en .mp4 y .webp (portada). */
function VideoFeria({ nombre, descripcion, boton }: { nombre: string; descripcion: string; boton: string }) {
  const [ancho] = useState(() => matchMedia('(min-width: 768px)').matches)
  const archivo = `/videos/${nombre}-${ancho ? 'horizontal' : 'vertical'}`
  return (
    <>
      <video
        {...{ loading: 'lazy' }}
        controls
        playsInline
        preload="none"
        poster={`${archivo}.webp`}
        width={ancho ? 1280 : 720}
        height={ancho ? 720 : 1280}
        aria-label={descripcion}
        className="mx-auto mt-10 h-auto max-h-[85svh] w-auto max-w-full rounded-3xl bg-black shadow-[0_24px_60px_rgba(0,0,0,0.5)] ring-1 ring-white/15"
      >
        <source src={`${archivo}.mp4`} type="video/mp4" />
      </video>
      <a href={`${archivo}.mp4`} download={`taxifer2027-${nombre}.mp4`} className={`relative mt-10 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold transition-transform hover:-translate-y-1 ${boton}`}>
        <Download size={20} /> Descargar video
      </a>
    </>
  )
}

function VideoMuyPronto() {
  return (
    <section className="relative pt-24 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 text-center">
        <Revelar>
          <h2 className="font-display text-4xl font-black leading-[0.95] tracking-tight sm:text-6xl">
            Algo grande
            <span className="mt-1 block -rotate-2 font-script text-5xl font-normal text-sol sm:text-7xl">viene en camino</span>
          </h2>
          <p className="mt-5 text-lg text-white/75">Dale play y súbele el volumen.</p>
        </Revelar>
        <VideoFeria nombre="muy-pronto" descripcion="Video de suspenso de Taxifer 2027: muy pronto, programa general de actividades, enero 2027" boton="bg-sol text-noche" />
      </div>
    </section>
  )
}

function TituloSeccionIzq() {
  return (
    <h2 className="font-display font-black text-5xl sm:text-6xl leading-[0.95] tracking-tight">
      La revista<br />
      <span className="font-script font-normal text-sol text-6xl sm:text-7xl -rotate-2 inline-block">digital</span>
    </h2>
  )
}

/** Solo la rueda (sin texto) para fondos animados */
function LogoRuedaSoloRueda({ lento = false }: { lento?: boolean }) {
  const cx = 300, cy = 300, R = 280
  const colores = ['#ff2d87', '#ff7a1a', '#ffc93c', '#00c2b2', '#2e7bff', '#7b3ff2']
  return (
    <svg viewBox="0 0 600 600" className="w-full h-auto">
      <g className="anim-girar" style={{ transformOrigin: '300px 300px', transformBox: 'view-box', animationDuration: lento ? '120s' : '70s' }}>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#fff" strokeWidth="5" />
        <circle cx={cx} cy={cy} r={R - 30} fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="3 12" />
        {Array.from({ length: 16 }, (_, i) => {
          const a = (i / 16) * Math.PI * 2
          const x = cx + Math.cos(a) * R
          const y = cy + Math.sin(a) * R
          return (
            <g key={i}>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke="#fff" strokeWidth="2" />
              <circle cx={x} cy={y} r="18" fill={colores[i % 6]} />
            </g>
          )
        })}
        <circle cx={cx} cy={cy} r="22" fill="#ffc93c" />
      </g>
    </svg>
  )
}

