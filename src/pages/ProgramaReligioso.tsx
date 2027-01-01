import { useEffect, useRef } from 'react'
import { ALBAS, PARROQUIA, RELIGIOSO, type Acto } from '../data/religioso'
import { IMAGENES_RELIGIOSO, hora12, infoDia } from '../data/feria'
import { PapelPicado, TituloSeccion } from '../components/ui'
import { CambioPrograma } from '../components/CambioPrograma'
import GaleriaInvitaciones from '../components/Invitaciones'

const mayuscula = (t: string) => t[0].toUpperCase() + t.slice(1)
/** "la familia X" → "Familia X" */
const sinArticulo = (t: string) => mayuscula(t.replace(/^las? /, ''))

export default function ProgramaReligioso() {
  const tira = useRef<HTMLOListElement>(null)
  const hoy = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Guatemala', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())

  useEffect(() => {
    // link directo a un día (…/programa-religioso#dia-12)
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    // en el teléfono, la tira empieza en el día de hoy
    const t = tira.current
    const activo = t?.querySelector<HTMLElement>('[data-hoy]')
    if (t && activo) t.scrollLeft = activo.offsetLeft - t.clientWidth / 2 + activo.clientWidth / 2
  }, [])

  return (
    <div className="bg-crema text-noche min-h-screen">
      {/* Encabezado */}
      <header className="relative overflow-hidden bg-noche text-white pt-[calc(8.1vw+7rem)] sm:pt-[calc(8.1vw+8.5rem)] pb-24 grano">
        <div className="absolute inset-0 bg-[radial-gradient(90%_80%_at_50%_45%,#7b3ff2,#4a1ba6_45%,transparent_90%)] opacity-80" />
        <PapelPicado className="absolute inset-x-0 top-16 sm:top-20" cantidad={12} />
        <div className="relative mx-auto max-w-5xl px-4 text-center">
          <img src="/eventos/cruz.webp" alt="" width={560} height={796} className="mx-auto h-40 w-auto sm:h-52" />
          <h1 className="mt-4">
            <span className="mb-2 block font-script text-4xl sm:text-5xl -rotate-3 anim-pop">Programa </span>
            <span className="block font-display font-black uppercase text-[min(11.6vw,6rem)] text-sol tracking-tight leading-[0.95] anim-entrar">Religioso</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg font-bold text-balance">En honor al {PARROQUIA.honor}</p>
          <p className="mt-2 text-white/80">Del 1 al 16 de enero, 2027 · {PARROQUIA.nombre}</p>
          <CambioPrograma />
        </div>
      </header>

      {/* Días (pegajoso): cada número baja a su día */}
      <nav aria-label="Días de enero" className="sticky top-18 sm:top-22 z-30 -mt-10 mx-auto max-w-5xl px-4">
        <ol ref={tira} className="relative flex gap-1.5 overflow-x-auto rounded-3xl bg-white/90 p-2 shadow-[0_16px_40px_rgba(10,16,51,0.18)] ring-1 ring-noche/10 backdrop-blur-xl [scrollbar-width:none]">
          {RELIGIOSO.map(({ fecha }) => {
            const d = infoDia(fecha)
            const esHoy = fecha === hoy
            return (
              <li key={fecha} className="min-w-13 grow" data-hoy={esHoy || undefined}>
                <a href={`#dia-${d.num}`} aria-label={`${d.dia} ${d.num}${esHoy ? ', hoy' : ''}`} className={`block rounded-2xl py-1.5 text-center transition-colors ${esHoy ? 'bg-noche text-white' : d.num === 15 ? 'ring-2 ring-inset ring-fucsia/60 hover:bg-fucsia/10' : 'hover:bg-noche/5'}`}>
                  <span className={`block text-[0.65rem] font-bold uppercase tracking-wider ${esHoy ? 'text-sol' : 'opacity-70'}`}>{esHoy ? 'Hoy' : d.corto}</span>
                  <span className="block font-display font-black text-xl leading-none">{d.num}</span>
                </a>
              </li>
            )
          })}
        </ol>
      </nav>

      <div className="mx-auto max-w-5xl px-4 py-14">
        <p className="text-lg font-bold text-balance">Eucaristías por la salud y las intenciones de:</p>
        <ol className="mt-5 space-y-5">
          {RELIGIOSO.map(({ fecha, actos }) => {
            const d = infoDia(fecha)
            const es15 = d.num === 15
            return (
              <li key={fecha} id={`dia-${d.num}`} className="scroll-mt-40 sm:scroll-mt-44 overflow-hidden rounded-3xl bg-white ring-1 ring-noche/10 sm:grid sm:grid-cols-[10rem_1fr]">
                <div className={`flex items-baseline gap-2 px-5 py-4 text-white sm:flex-col sm:items-start sm:gap-0 ${es15 ? 'bg-gradient-to-br from-fucsia to-morado' : 'bg-noche'}`}>
                  <h2 className="flex items-baseline gap-2 whitespace-nowrap sm:flex-col sm:gap-0">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-sol">{d.dia} </span>
                    <span className="font-display text-4xl font-black leading-none sm:text-6xl">{d.num} </span>
                    <span className="text-sm font-bold opacity-85">de enero</span>
                  </h2>
                  {fecha === hoy && <p className="ml-auto rounded-full bg-sol px-3 py-1 text-xs font-black uppercase text-noche sm:ml-0 sm:mt-3">Hoy</p>}
                  {es15 && <p className="ml-auto whitespace-nowrap font-script text-xl sm:ml-0 sm:mt-2">¡El mero día!</p>}
                </div>
                <ul className="divide-y divide-noche/10">
                  {actos.map((a) => <FilaActo key={a.texto + a.hora} acto={a} fecha={fecha} />)}
                </ul>
              </li>
            )
          })}
        </ol>
      </div>

      {/* Albas */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#5a24c4] to-[#170d4a] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2>
                <span className="block -rotate-2 font-script text-4xl sm:text-5xl">Albas </span>
                <span className="mt-1 block font-display text-5xl font-black leading-none text-sol sm:text-7xl">5:00 a. m.</span>
              </h2>
              <p className="mt-5 max-w-md text-lg text-white/85">Del 1 al 15 de enero, en honor a la Consagrada Imagen del Cristo Negro de Taxisco. Las ofrecen los fieles devotos:</p>
            </div>
            <img src="/eventos/campana.webp" alt="" width={560} height={605} loading="lazy" className="h-36 w-auto sm:h-56" />
          </div>
          <ol className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {ALBAS.map((a, i) => (
              <li key={a} className="flex items-baseline gap-4 border-b border-white/15 py-3">
                <span className="w-10 shrink-0 font-display text-2xl font-black text-sol">{i + 1}</span>
                <span className="text-lg font-semibold">{a}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-noche py-20 text-white sm:py-24">
        <div className="px-4"><TituloSeccion etiqueta="Programa religioso" titulo="Para" script="compartir" /></div>
        <GaleriaInvitaciones lista={IMAGENES_RELIGIOSO} />
      </section>
    </div>
  )
}

function FilaActo({ acto: a, fecha }: { acto: Acto; fecha: string }) {
  return (
    <li className={`grid grid-cols-[6.5rem_1fr] items-baseline gap-3 px-5 py-4 sm:grid-cols-[7.5rem_1fr] ${a.especial ? 'bg-morado/10' : ''}`}>
      {a.hora ? <time dateTime={`${fecha}T${a.hora}-06:00`} className="whitespace-nowrap font-bold text-[#5b2bd0]">{hora12(a.hora)}</time> : <span className="text-sm font-bold text-[#5b2bd0] sm:text-base">Seguidamente</span>}
      <div>
        <p className={a.especial ? 'font-display text-lg font-black leading-snug' : 'text-lg font-semibold leading-snug'}>
          {a.lema && <span className="font-bold text-[#5b2bd0]">{a.lema}: </span>}
          {a.especial ? a.texto : sinArticulo(a.texto)}
        </p>
        {a.nota && <p className="mt-1 text-noche/75">{a.nota}</p>}
      </div>
    </li>
  )
}
