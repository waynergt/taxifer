import type { ReactNode } from 'react'
import LogoSticker from '../components/logos/LogoSticker'
import LogoRueda from '../components/logos/LogoRueda'
import { Herradura } from '../pages/Inicio'
import { CATEGORIAS, EVENTOS, FECHAS, FERIA, hora12, infoDia } from '../data/feria'

/* Todas las medidas usan cqw (1% del ancho de la página) para que la revista
   se vea idéntica en teléfono, tablet o computadora. */

function Pagina({ children, className = '', num, claro = false }: { children: ReactNode; className?: string; num?: number; claro?: boolean }) {
  return (
    <div className={`relative h-full w-full overflow-hidden [container-type:size] ${className}`}>
      {children}
      {num !== undefined && (
        <div className={`absolute bottom-[3cqw] inset-x-[7cqw] flex items-center justify-between text-[2.2cqw] font-bold uppercase tracking-[0.3cqw] ${claro ? 'text-white/60' : 'text-noche/50'}`}>
          <span>Taxifer {FERIA.anio}</span>
          <span>{String(num).padStart(2, '0')}</span>
        </div>
      )}
    </div>
  )
}

function Kicker({ children, color = '#ff2d87' }: { children: ReactNode; color?: string }) {
  return (
    <span className="inline-block rounded-full px-[3cqw] py-[1cqw] text-[2.4cqw] font-black uppercase tracking-[0.5cqw] text-white" style={{ background: color }}>
      {children}
    </span>
  )
}

function Pendiente({ children }: { children: ReactNode }) {
  return <span className="rounded bg-sol/40 px-[1cqw] text-noche/80 italic">{children}</span>
}

function ProgramaDias({ fechas }: { fechas: string[] }) {
  return (
    <div className="space-y-[3cqw]">
      {fechas.map((f) => {
        const d = infoDia(f)
        const es15 = d.num === 15
        return (
          <div key={f} className="flex gap-[3cqw]">
            <div className={`shrink-0 w-[15cqw] rounded-[2.5cqw] py-[1.5cqw] text-center ${es15 ? 'bg-fucsia text-white' : 'bg-noche text-white'}`}>
              <div className="text-[2cqw] font-bold uppercase tracking-wider text-sol">{d.corto}</div>
              <div className="font-display font-black text-[7cqw] leading-none">{d.num}</div>
            </div>
            <ul className="grow space-y-[1.4cqw] border-l-[0.6cqw] border-dotted border-noche/20 pl-[3cqw]">
              {EVENTOS.filter((e) => e.fecha === f).map((e) => (
                <li key={e.id} className="leading-tight">
                  <span className="font-display font-black text-[2.5cqw]" style={{ color: CATEGORIAS[e.categoria].color === '#FFC93C' ? '#c98a00' : CATEGORIAS[e.categoria].color }}>{hora12(e.hora)}</span>
                  <span className="block text-[3cqw] font-bold text-noche">{e.titulo}{!e.confirmado && ' *'}</span>
                  <span className="block text-[2.4cqw] text-noche/60">{e.lugar}</span>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

export const PAGINAS: { titulo: string; nodo: ReactNode }[] = [
  /* PORTADA */
  {
    titulo: 'Portada',
    nodo: (
      <Pagina className="bg-[radial-gradient(130%_90%_at_50%_115%,#ffc93c,#ff7a1a_18%,#ff2d87_36%,#7b3ff2_58%,#0a1033_85%)] text-white">
        <div className="absolute inset-x-0 top-0 h-[1.6cqw] franja" />
        <div className="absolute -right-[30cqw] -bottom-[20cqw] w-[100cqw] opacity-30"><LogoRueda className="w-full" /></div>
        <div className="relative flex h-full flex-col p-[7cqw]">
          <div className="flex items-start justify-between">
            <span className="text-[2.4cqw] font-black uppercase tracking-[0.7cqw]">Revista oficial</span>
            <span className="text-right text-[2.4cqw] font-bold uppercase tracking-[0.4cqw] text-sol">Edición<br />{FERIA.anio}</span>
          </div>
          <div className="mt-[3cqw] mx-auto w-[68%]"><LogoSticker className="w-full drop-shadow-[0_3cqw_3cqw_rgba(0,0,0,0.4)]" /></div>
          <p className="mt-[3cqw] text-center font-serif italic text-[4.5cqw] leading-tight">{FERIA.lema}</p>
          <div className="mt-auto space-y-[2cqw]">
            {[['Especial', 'Desfile hípico: el orgullo que galopa'], ['15 de enero', 'Los Hermanos Rosario en Taxisco'], ['Programa', '6 días de fiesta, día por día']].map(([k, t]) => (
              <div key={k} className="flex items-baseline gap-[2cqw]">
                <span className="shrink-0 rounded-full bg-sol px-[2cqw] py-[0.5cqw] text-[2.2cqw] font-black uppercase text-noche">{k}</span>
                <span className="font-display font-bold text-[3.1cqw] leading-tight">{t}</span>
              </div>
            ))}
          </div>
          <div className="mt-[4cqw] flex items-end justify-between">
            <span className="font-display font-black text-[4cqw] leading-none">11—16<br /><span className="text-[2.6cqw] font-bold tracking-[0.4cqw]">ENERO</span></span>
            <span className="text-[2.4cqw] font-bold uppercase tracking-[0.3cqw]">Taxisco, Santa Rosa</span>
          </div>
        </div>
      </Pagina>
    ),
  },

  /* ÍNDICE */
  {
    titulo: 'Índice',
    nodo: (
      <Pagina className="bg-crema text-noche" num={2}>
        <div className="p-[8cqw]">
          <p className="font-script text-[9cqw] text-fucsia -rotate-3">En esta</p>
          <h2 className="-mt-[2cqw] font-display font-black uppercase text-[11cqw] leading-none tracking-tight">Edición</h2>
          <ol className="mt-[4cqw] space-y-[1.1cqw]">
            {[
              ['03', 'Mensaje institucional', '#2e7bff'],
              ['04', 'Taxisco, nuestra historia', '#ff7a1a'],
              ['05', 'Fe que nos une', '#7b3ff2'],
              ['06', 'Desfile hípico', '#ff7a1a'],
              ['08', 'Reina Taxifer 2027', '#ffc93c'],
              ['09', 'Programa de actividades', '#00c2b2'],
              ['12', 'Los Hermanos Rosario', '#ff2d87'],
              ['13', 'Bailes y rodeo', '#7b3ff2'],
              ['14', 'Taxistecos Ausentes', '#2e7bff'],
              ['15', 'Orgullo taxisteco', '#00c2b2'],
              ['16', 'Sabores de feria', '#ff7a1a'],
              ['17', 'Agradecimientos', '#7b3ff2'],
            ].map(([n, t, c]) => (
              <li key={n} className="flex items-baseline gap-[3cqw] border-b border-noche/10 pb-[1cqw]">
                <span className="w-[9cqw] font-display font-black text-[4.4cqw] leading-none" style={{ color: c }}>{n}</span>
                <span className="font-serif text-[3.6cqw] italic leading-tight">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </Pagina>
    ),
  },

  /* MENSAJE */
  {
    titulo: 'Mensaje institucional',
    nodo: (
      <Pagina className="bg-white text-noche" num={3}>
        <div className="absolute right-0 top-0 h-full w-[2cqw] franja [writing-mode:vertical-lr]" />
        <div className="p-[8cqw] pr-[10cqw]">
          <Kicker color="#2e7bff">Mensaje institucional</Kicker>
          <h2 className="mt-[4cqw] font-serif text-[8cqw] leading-[1.02] font-black">
            Queridas familias <em className="text-cielo">taxistecas</em>
          </h2>
          <div className="mt-[5cqw] space-y-[3cqw] text-[3.3cqw] leading-relaxed text-noche/80">
            <p>Con alegría les damos la bienvenida a la Feria Titular {FERIA.anio}, la fiesta que cada enero reúne a nuestras familias, a los hijos que regresan y a los visitantes que nos honran con su presencia.</p>
            <p>Este año preparamos un programa para todas las edades: la fe y la tradición de nuestro pueblo, el colorido desfile hípico, el deporte, la cultura y la música que nos hace bailar.</p>
            <p>Les invitamos a vivir la feria con respeto, en paz y en familia. ¡Taxisco les espera!</p>
            <p className="text-[2.6cqw]"><Pendiente>[Texto sugerido · reemplazar por el mensaje oficial del Alcalde]</Pendiente></p>
          </div>
          <div className="mt-[6cqw] flex items-center gap-[3cqw]">
            <img src="/logo-muni.png" alt="" className="h-[14cqw] w-[14cqw] rounded-full object-contain ring-1 ring-noche/10" />
            <div>
              <p className="font-display font-black text-[3.4cqw]">Corporación Municipal</p>
              <p className="text-[2.8cqw] text-noche/60">Municipalidad de Taxisco, Santa Rosa</p>
            </div>
          </div>
        </div>
      </Pagina>
    ),
  },

  /* HISTORIA */
  {
    titulo: 'Historia',
    nodo: (
      <Pagina className="bg-crema text-noche" num={4}>
        <div className="h-[38%] relative overflow-hidden bg-[linear-gradient(180deg,#ffc93c,#ff7a1a_55%,#ff2d87)]">
          <div className="absolute bottom-0 inset-x-0 h-[30%] bg-[repeating-linear-gradient(0deg,#00c2b2_0_1.2cqw,#2e7bff_1.2cqw_2.4cqw)] opacity-90" />
          <div className="absolute left-1/2 bottom-[22%] h-[30cqw] w-[30cqw] -translate-x-1/2 rounded-full bg-sol/90 blur-[0.4cqw]" />
          <p className="absolute left-[8cqw] top-[7cqw] font-display font-black uppercase text-white text-[11cqw] leading-[0.85] drop-shadow-[0.6cqw_0.6cqw_0_#0a1033]">Nuestra<br />historia</p>
        </div>
        <div className="p-[8cqw] pt-[6cqw] text-[3.2cqw] leading-relaxed text-noche/80 [column-count:2] [column-gap:5cqw]">
          <p><span className="float-left mr-[1.5cqw] font-serif font-black text-[11cqw] leading-[0.8] text-naranja">T</span>axisco es uno de los municipios con más historia de Santa Rosa. Antes de la Colonia, estas tierras fueron habitadas por el pueblo xinca, cuya herencia aún vive en nombres y costumbres de la región.</p>
          <p className="mt-[2.5cqw]">Tras la Independencia, Taxisco perteneció a distintas jurisdicciones hasta integrarse al departamento de Santa Rosa, creado a mediados del siglo XIX.</p>
          <p className="mt-[2.5cqw]">Hoy es tierra de ganaderos y agricultores, de comerciantes y pescadores, y puerta a las playas del Pacífico, con Monterrico como joya turística.</p>
          <p className="mt-[2.5cqw] font-serif italic text-noche">Cada enero, la feria titular celebra todo lo que somos.</p>
        </div>
      </Pagina>
    ),
  },

  /* FE */
  {
    titulo: 'Fe que nos une',
    nodo: (
      <Pagina className="bg-[radial-gradient(90%_60%_at_50%_30%,#3b2a8f,#141b4d_60%,#0a1033)] text-white" num={5} claro>
        <div className="flex h-full flex-col items-center p-[8cqw] text-center">
          <Kicker color="#7b3ff2">Fe y tradición</Kicker>
          <div className="relative mt-[8cqw] h-[34cqw] w-[34cqw]">
            {Array.from({ length: 24 }, (_, i) => (
              <span key={i} className="absolute left-1/2 top-1/2 h-[17cqw] w-[0.6cqw] origin-top rounded-full bg-gradient-to-b from-sol to-transparent" style={{ rotate: `${i * 15}deg` }} />
            ))}
            <div className="absolute inset-[30%] rounded-full bg-sol/90 shadow-[0_0_8cqw_#ffc93c]" />
            <div className="absolute left-1/2 top-[18%] h-[64%] w-[3.2cqw] -translate-x-1/2 rounded bg-noche" />
            <div className="absolute left-[28%] top-[34%] h-[3.2cqw] w-[44%] rounded bg-noche" />
          </div>
          <p className="mt-[8cqw] font-script text-[8cqw] text-sol -rotate-2">15 de enero</p>
          <h2 className="font-serif font-black text-[8.5cqw] leading-tight">Día del Santo Patrono</h2>
          <p className="mt-[4cqw] text-[3.3cqw] leading-relaxed text-white/80">
            El corazón de la feria es la fe. Desde la alborada con marimba y pólvora hasta la misa solemne, Taxisco honra a su patrono con la devoción que ha pasado de generación en generación.
          </p>
          <p className="mt-[3cqw] text-[2.4cqw] text-white/50"><span className="rounded bg-white/10 px-[1cqw] italic">[Confirmar con la parroquia el nombre oficial de la advocación y horarios]</span></p>
        </div>
      </Pagina>
    ),
  },

  /* DESFILE HÍPICO */
  {
    titulo: 'Desfile hípico',
    nodo: (
      <Pagina className="bg-naranja text-noche" num={6}>
        <div className="absolute -right-[18cqw] -top-[6cqw] w-[80cqw] text-sol rotate-12 opacity-80"><Herradura className="w-full" /></div>
        <div className="relative p-[8cqw]">
          <Kicker color="#0a1033">Especial</Kicker>
          <h2 className="mt-[5cqw] font-display font-black uppercase text-[14cqw] leading-[0.82] tracking-tight text-white drop-shadow-[0.8cqw_0.8cqw_0_#0a1033]">Desfile</h2>
          <p className="-mt-[2cqw] font-script text-[17cqw] leading-none text-noche -rotate-3">Hípico</p>
          <p className="mt-[4cqw] text-[3.4cqw] font-semibold leading-relaxed max-w-[85%]">
            Es el evento más vistoso de la feria. Los caballistas suben por la calle principal hacia barrio El Calvario, pasan por la Colonia Castillo y terminan frente a la escuela federal.
          </p>
          <div className="mt-[6cqw] grid grid-cols-2 gap-[3cqw]">
            {[['Miércoles 13', 'de enero'], ['10:00 a. m.', 'Hora de salida'], ['El Trébol', 'Salida · La Crucita'], ['Rodeo', '13 y 14 · 5:00 p. m.']].map(([a, b]) => (
              <div key={a} className="rounded-[3cqw] bg-white p-[3cqw] shadow-[0_1cqw_0_#0a1033]">
                <div className="font-display font-black text-[4.2cqw]">{a}</div>
                <div className="text-[2.6cqw] font-bold uppercase tracking-wide text-noche/60">{b}</div>
              </div>
            ))}
          </div>
        </div>
      </Pagina>
    ),
  },

  /* RECORRIDO */
  {
    titulo: 'Recorrido del desfile',
    nodo: (
      <Pagina className="bg-crema text-noche" num={7}>
        <img src="/eventos/recorrido-desfile-hipico.webp" alt="Mapa del recorrido del desfile hípico" className="w-full" />
        <div className="p-[7cqw] pt-[5cqw]">
          <h2 className="font-display text-[7cqw] font-black leading-none">El recorrido</h2>
          <ol className="mt-[4cqw] space-y-[2.4cqw]">
            {[
              ['Salida', 'El Trébol (La Crucita)'],
              ['Centro', 'Iglesia, Municipalidad y mercado municipal'],
              ['Sigue', 'Calle principal hacia barrio El Calvario'],
              ['Vuelta', 'Toda la Colonia Castillo'],
              ['Llegada', 'Escuela federal'],
            ].map(([a, b]) => (
              <li key={a} className="grid grid-cols-[21cqw_1fr] items-baseline">
                <span className="font-display text-[3.2cqw] font-black text-[#b34700]">{a}</span>
                <span className="text-[3.3cqw] font-semibold leading-snug">{b}</span>
              </li>
            ))}
          </ol>
          <p className="mt-[4cqw] text-[2.8cqw] leading-relaxed"><b>Cuadras y caballistas:</b> confirmen su participación al 5525 4914. No se permiten armas largas.</p>
        </div>
      </Pagina>
    ),
  },

  /* REINA */
  {
    titulo: 'Reina Taxifer',
    nodo: (
      <Pagina className="bg-crema text-noche" num={8}>
        <div className="p-[8cqw]">
          <Kicker color="#c98a00">Coronación</Kicker>
          <h2 className="mt-[4cqw] font-serif font-black text-[9cqw] leading-none">Reina <em className="text-fucsia">Taxifer</em> {FERIA.anio}</h2>
          <div className="mt-[5cqw] relative aspect-[4/3] rounded-[4cqw] bg-[repeating-linear-gradient(45deg,#fff_0_2cqw,#ffe9c2_2cqw_4cqw)] ring-[0.6cqw] ring-sol flex flex-col items-center justify-center text-center">
            <span className="text-[11cqw]">👑</span>
            <p className="font-display font-black text-[3.6cqw]">Fotografía oficial</p>
            <p className="text-[2.6cqw] text-noche/60 px-[8cqw]">Espacio reservado para la foto de la reina electa la noche del 11 de enero.</p>
          </div>
          <div className="mt-[4cqw] grid grid-cols-5 gap-[2cqw]">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="aspect-square rounded-full bg-white ring-[0.5cqw] ring-noche/10 grid place-items-center text-[2.2cqw] text-noche/40">Candidata</div>
            ))}
          </div>
        </div>
      </Pagina>
    ),
  },

  /* PROGRAMA I */
  {
    titulo: 'Programa (I)',
    nodo: (
      <Pagina className="bg-white" num={9}>
        <div className="h-[1.6cqw] franja" />
        <div className="p-[7cqw]">
          <p className="font-script text-[7cqw] text-turquesa -rotate-2">Programa de</p>
          <h2 className="-mt-[1cqw] mb-[5cqw] font-display font-black uppercase text-[9cqw] leading-none text-noche">Actividades</h2>
          <ProgramaDias fechas={FECHAS.slice(0, 2)} />
          <img src="/invitaciones/12-baile-social.webp" alt="Invitación al Baile Social" className="mx-auto mt-[4cqw] w-[27cqw] rounded-[2cqw]" />
        </div>
      </Pagina>
    ),
  },

  /* PROGRAMA II */
  {
    titulo: 'Programa (II)',
    nodo: (
      <Pagina className="bg-white" num={10}>
        <div className="h-[1.6cqw] franja" />
        <div className="p-[7cqw]">
          <ProgramaDias fechas={FECHAS.slice(2, 4)} />
          <div className="mt-[6cqw] grid grid-cols-2 gap-[3cqw]">
            <img src="/invitaciones/13-desfile-hipico.webp" alt="Invitación al Desfile Hípico" className="h-[40cqw] w-full rounded-[2cqw] object-cover object-top" />
            <img src="/invitaciones/13-y-14-rodeo.webp" alt="Invitación al rodeo" className="h-[40cqw] w-full rounded-[2cqw] object-cover object-top" />
          </div>
        </div>
      </Pagina>
    ),
  },

  /* PROGRAMA III */
  {
    titulo: 'Programa (III)',
    nodo: (
      <Pagina className="bg-white" num={11}>
        <div className="h-[1.6cqw] franja" />
        <div className="p-[7cqw]">
          <ProgramaDias fechas={FECHAS.slice(4)} />
          <p className="mt-[3cqw] rounded-[2cqw] bg-crema p-[2.4cqw] text-[2.4cqw] text-noche/70">
            * Actividad por confirmar. Consulta la versión actualizada en la web oficial de Taxifer {FERIA.anio}.
          </p>
        </div>
      </Pagina>
    ),
  },

  /* HERMANOS ROSARIO */
  {
    titulo: 'Los Hermanos Rosario',
    nodo: (
      <Pagina className="bg-noche text-white" num={12} claro>
        <div className="absolute -left-[10cqw] -top-[10cqw] h-[140%] w-[30cqw] rotate-[20deg] bg-gradient-to-b from-fucsia/60 to-transparent blur-[3cqw]" />
        <div className="absolute -right-[10cqw] -top-[10cqw] h-[140%] w-[30cqw] -rotate-[20deg] bg-gradient-to-b from-sol/50 to-transparent blur-[3cqw]" />
        <div className="relative flex h-full flex-col p-[8cqw]">
          <div className="flex items-center justify-between">
            <Kicker color="#00c2b2">Confirmado</Kicker>
            <span className="font-display font-black text-[3cqw] text-sol">VIE 15 · 8 PM</span>
          </div>
          <p className="mt-[4cqw] font-script text-[8cqw] text-sol -rotate-3">La noche grande</p>
          <h2 className="font-display font-black uppercase text-[10.4cqw] leading-[0.86] tracking-tight">
            Los<br /><span className="texto-atardecer">Hermanos</span><br />Rosario
          </h2>
          <p className="mt-[3cqw] text-[3.2cqw] leading-relaxed text-white/80">
            Concierto internacional para cerrar con broche de oro el día principal de la feria, alternando con Banda Vega y Luz Alvarado.
          </p>
          <div className="relative mt-auto flex justify-center">
            <div className="absolute bottom-0 h-[30cqw] w-[52cqw] rounded-t-full bg-gradient-to-br from-sol to-fucsia" />
            <img src="/eventos/hermanos-rosario.webp" alt="Los Hermanos Rosario" className="relative w-[41cqw]" />
          </div>
          <div className="mb-[4cqw] rounded-[2.5cqw] bg-sol p-[2.6cqw] text-center text-noche">
            <p className="font-display text-[3.1cqw] font-black">Mesa VIP Q500 · General gradas Q250</p>
            <p className="mt-[0.6cqw] text-[2.5cqw] font-semibold">Estadio Municipal · Boletos en tuboleto.com y en la Municipalidad</p>
          </div>
        </div>
      </Pagina>
    ),
  },

  /* BAILES Y RODEO */
  {
    titulo: 'Bailes y rodeo',
    nodo: (
      <Pagina className="bg-morado text-white" num={13} claro>
        <div className="p-[7cqw]">
          <p className="-rotate-2 font-script text-[8cqw] leading-none text-sol">Del 12 al 14 de enero</p>
          <h2 className="mt-[1cqw] font-display text-[7.8cqw] font-black uppercase leading-[0.9]">Bailes y rodeo</h2>
          <div className="mt-[4cqw] grid grid-cols-2 gap-[3cqw]">
            {[
              ['12-baile-social', 'Baile Social', 'Mar 12 · 8:00 p. m. · Salón Municipal'],
              ['13-fm-de-zacapa', 'FM de Zacapa', 'Mié 13 · 8:00 p. m. · Salón Municipal'],
              ['13-rodeo', 'Rodeo', 'Mié 13 · 5:00 p. m. · Coliseo Municipal'],
              ['14-rodeo', 'Rodeo', 'Jue 14 · 5:00 p. m. · Coliseo Municipal'],
            ].map(([a, t, d]) => (
              <div key={a}>
                <img src={`/invitaciones/${a}.webp`} alt={`${t}. ${d}`} className="h-[43.5cqw] w-full rounded-[2cqw] object-cover object-top" />
                <p className="mt-[1cqw] text-[2.2cqw] font-bold">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </Pagina>
    ),
  },

  /* TAXISTECOS AUSENTES */
  {
    titulo: 'Taxistecos Ausentes',
    nodo: (
      <Pagina className="bg-gradient-to-br from-cielo to-[#1f2870] text-white" num={14} claro>
        <div className="p-[8cqw]">
          <img src="/eventos/taxistecos-ausentes.webp" alt="Taxistecos Ausentes" className="w-[30cqw] rounded-[3cqw] bg-white p-[2cqw]" />
          <p className="mt-[3cqw] -rotate-2 font-script text-[6.4cqw] leading-none text-sol">Sábado 16 de enero</p>
          <h2 className="mt-[1.5cqw] font-display text-[6cqw] font-black leading-[0.95]">Primer Desfile de las Tradiciones Taxistecas</h2>
          <p className="mt-[3cqw] text-[3cqw] leading-relaxed text-white/85">
            Un día para los que están lejos y para los que vuelven a casa. Con David Humberto Ordóñez, “El Beto, el Mariachi”, y Marcela Lemus; cuadra de floreadores de Ingliberto Villegas, bailes, marimba y más.
          </p>
          <ol className="mt-[3cqw] divide-y divide-white/20">
            {EVENTOS.filter((e) => e.fecha === '2027-01-16').map((e) => (
              <li key={e.id} className="grid grid-cols-[21cqw_1fr] py-[1.4cqw]">
                <span className="font-display text-[2.8cqw] font-black text-sol">{hora12(e.hora)}</span>
                <span className="text-[2.4cqw] text-white/75"><b className="block text-[3cqw] leading-tight text-white">{e.titulo}</b>{e.lugar}</span>
              </li>
            ))}
          </ol>
        </div>
      </Pagina>
    ),
  },

  /* ORGULLO */
  {
    titulo: 'Orgullo taxisteco',
    nodo: (
      <Pagina className="bg-turquesa text-noche" num={15}>
        <div className="p-[8cqw]">
          <h2 className="font-display font-black uppercase text-[10cqw] leading-[0.9]">Orgullo</h2>
          <p className="-mt-[1cqw] font-script text-[11cqw] leading-none text-white drop-shadow-[0.5cqw_0.5cqw_0_#0a1033] -rotate-2">taxisteco</p>
          <div className="mt-[6cqw] grid grid-cols-2 gap-[3cqw]">
            {[
              ['🌊', 'Monterrico', 'Arena volcánica, manglares, atardeceres y la liberación de tortugas marinas.', '#2e7bff'],
              ['🐂', 'Ganadería', 'Herencia del campo, jinetes y la cultura del caballo.', '#ff7a1a'],
              ['☕', 'Café', 'Fruto rojo que aparece con orgullo en nuestro escudo.', '#ff2d87'],
              ['🌽', 'Maíz', 'La milpa que alimenta la mesa de cada familia.', '#ffc93c'],
            ].map(([e, t, d, c]) => (
              <div key={t} className="rounded-[4cqw] bg-white p-[4cqw] shadow-[0_1.2cqw_0_var(--c)]" style={{ ['--c' as string]: c }}>
                <span className="text-[8cqw]">{e}</span>
                <h3 className="mt-[1cqw] font-display font-black text-[4cqw]">{t}</h3>
                <p className="mt-[1cqw] text-[2.8cqw] leading-snug text-noche/70">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </Pagina>
    ),
  },

  /* SABORES */
  {
    titulo: 'Sabores de feria',
    nodo: (
      <Pagina className="bg-crema text-noche" num={16}>
        <div className="p-[8cqw]">
          <Kicker color="#ff7a1a">Gastronomía</Kicker>
          <h2 className="mt-[4cqw] font-serif font-black text-[10cqw] leading-none">Sabores<br /><em className="text-naranja">de feria</em></h2>
          <ul className="mt-[6cqw] space-y-[3cqw]">
            {[
              ['Quesos y crema', 'Orgullo lácteo de la región, perfectos con tortilla recién salida del comal.'],
              ['Churrascos y carne asada', 'El olor que anuncia que la feria ya empezó.'],
              ['Elotes y atol', 'Locos, asados o cocidos; y un atol de elote calientito.'],
              ['Mariscos del Pacífico', 'Ceviche, caldos y pescado frito, frescos desde la costa.'],
              ['Dulces típicos', 'Cocadas, colochos de guayaba, canillitas de leche y algodones.'],
            ].map(([t, d], i) => (
              <li key={t} className="flex gap-[3cqw]">
                <span className="shrink-0 grid h-[8cqw] w-[8cqw] place-items-center rounded-full font-display font-black text-[3.4cqw] text-white" style={{ background: ['#ff2d87', '#ff7a1a', '#c98a00', '#00c2b2', '#7b3ff2'][i] }}>{i + 1}</span>
                <div>
                  <h3 className="font-display font-black text-[3.6cqw]">{t}</h3>
                  <p className="text-[3cqw] text-noche/70 leading-snug">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Pagina>
    ),
  },

  /* AGRADECIMIENTOS */
  {
    titulo: 'Agradecimientos',
    nodo: (
      <Pagina className="bg-white text-noche" num={17}>
        <div className="p-[8cqw]">
          <Kicker color="#7b3ff2">Gracias</Kicker>
          <h2 className="mt-[4cqw] font-display font-black text-[8cqw] leading-none">Hacen posible<br /><span className="font-script font-normal text-fucsia text-[10cqw]">esta feria</span></h2>
          <div className="mt-[5cqw] grid grid-cols-3 gap-[2.4cqw]">
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i} className="aspect-[4/3] rounded-[2.5cqw] border-[0.5cqw] border-dashed border-noche/15 grid place-items-center text-[2.4cqw] font-bold text-noche/35">Patrocinador</div>
            ))}
          </div>
          <p className="mt-[4cqw] text-[3cqw] leading-relaxed text-noche/75">
            A comerciantes, caballistas, comités, iglesia, cuerpos de socorro, PNC, voluntarios y a cada familia que abre sus puertas en enero: ¡gracias por hacer grande a Taxisco!
          </p>
          <p className="mt-[3cqw] text-[2.4cqw]"><Pendiente>[Colocar logos de patrocinadores]</Pendiente></p>
        </div>
      </Pagina>
    ),
  },

  /* CONTRAPORTADA */
  {
    titulo: 'Contraportada',
    nodo: (
      <Pagina className="bg-noche text-white">
        <div className="absolute inset-x-0 bottom-0 h-[1.6cqw] franja" />
        <div className="flex h-full flex-col items-center justify-center p-[10cqw] text-center">
          <LogoSticker className="w-[80cqw]" />
          <p className="mt-[6cqw] font-script text-[9cqw] text-sol -rotate-2">¡Te esperamos!</p>
          <p className="mt-[2cqw] font-display font-black text-[4cqw] uppercase tracking-[0.3cqw]">{FERIA.fechasTexto}</p>
          <p className="mt-[1cqw] text-[3cqw] text-white/70">{FERIA.lugar}</p>
          <div className="mt-[8cqw] flex items-center gap-[3cqw] text-left">
            <img src="/logo-muni.png" alt="" className="h-[13cqw] w-[13cqw] rounded-full bg-white object-contain p-[1cqw]" />
            <p className="text-[2.6cqw] text-white/70">Organiza<br /><b className="text-white text-[3.2cqw]">{FERIA.organiza}</b></p>
          </div>
        </div>
      </Pagina>
    ),
  },
]
