/* =====================================================================
   DATOS DE LA FERIA · editar aquí y se actualiza la web y la revista
   ===================================================================== */

export const FERIA = {
  nombre: 'Taxifer',
  anio: 2027,
  lema: 'Con fe, tradición y el corazón de Taxisco',
  inicio: '2027-01-09T19:00:00-06:00', // inicio de la cuenta regresiva
  fechasTexto: '9 al 16 de enero, 2027',
  diaPrincipal: '15 de enero',
  lugar: 'Taxisco, Santa Rosa, Guatemala',
  organiza: 'Municipalidad de Taxisco',
  fechasConfirmadas: false, // cambiar a true cuando la municipalidad confirme fechas
  desarrollador: {
    nombre: 'Wayner López',
    telefono: '4494-9966', // Guatemala (+502)
    whatsapp: 'https://wa.me/50244949966?text=' + encodeURIComponent('Hola Wayner, vi la página de Taxifer 2027 y quisiera más información.'),
  },
  redes: {
    facebook: 'https://www.facebook.com/tumunitaxisco',
    tiktok: 'https://www.tiktok.com/@munitaxisco.2024',
  },
}

export type Categoria = 'fe' | 'hipico' | 'musica' | 'deporte' | 'cultura' | 'social'

export const CATEGORIAS: Record<Categoria, { nombre: string; color: string; texto: string }> = {
  fe: { nombre: 'Fe y tradición', color: '#7B3FF2', texto: '#fff' },
  hipico: { nombre: 'Hípico y rodeo', color: '#FF7A1A', texto: '#fff' },
  musica: { nombre: 'Música y bailes', color: '#FF2D87', texto: '#fff' },
  deporte: { nombre: 'Deportes', color: '#00C2B2', texto: '#0A1033' },
  cultura: { nombre: 'Cultura', color: '#FFC93C', texto: '#0A1033' },
  social: { nombre: 'Proyección social', color: '#2E7BFF', texto: '#fff' },
}

export interface Evento {
  id: string
  fecha: string // AAAA-MM-DD
  hora: string // 24h  HH:MM
  titulo: string
  lugar: string
  categoria: Categoria
  confirmado: boolean
  destacado?: boolean
  detalle?: string
}

export const EVENTOS: Evento[] = [
  { id: 'coronacion', fecha: '2027-01-09', hora: '19:00', titulo: 'Velada de Elección y Coronación de la Reina Taxifer 2027', lugar: 'Salón Municipal', categoria: 'cultura', confirmado: false, destacado: true, detalle: 'La noche más elegante de la feria: presentación de candidatas, traje típico, traje de gala y coronación.' },

  { id: 'inauguracion', fecha: '2027-01-10', hora: '08:00', titulo: 'Misa de Acción de Gracias e Inauguración oficial', lugar: 'Iglesia parroquial y Plaza Municipal', categoria: 'fe', confirmado: false },
  { id: 'hipico', fecha: '2027-01-10', hora: '10:00', titulo: 'Tradicional Desfile Hípico', lugar: 'Calles principales del municipio', categoria: 'hipico', confirmado: false, destacado: true, detalle: 'Caballistas de toda la región recorren Taxisco con sus mejores ejemplares. ¡El desfile más esperado del año!' },
  { id: 'rodeo-1', fecha: '2027-01-10', hora: '17:00', titulo: 'Gran Jaripeo y Rodeo', lugar: 'Plaza de Toros', categoria: 'hipico', confirmado: false },

  { id: 'futbol-master', fecha: '2027-01-11', hora: '09:00', titulo: 'Cuadrangular de Fútbol Máster', lugar: 'Estadio Municipal', categoria: 'deporte', confirmado: false },

  { id: 'copa-12', fecha: '2027-01-12', hora: '09:00', titulo: 'Tradicional Copa 12 de Enero', lugar: 'Estadio Municipal', categoria: 'deporte', confirmado: false },
  { id: 'baile-social', fecha: '2027-01-12', hora: '19:00', titulo: 'Baile Social de Gala (traje formal)', lugar: 'Salón Municipal', categoria: 'musica', confirmado: false },

  { id: 'baloncesto', fecha: '2027-01-13', hora: '16:00', titulo: 'Cuadrangular de Baloncesto masculino y femenino', lugar: 'Salón Municipal', categoria: 'deporte', confirmado: false },

  { id: 'rodeo-2', fecha: '2027-01-14', hora: '17:00', titulo: 'Jaripeo y Rodeo · Segunda noche', lugar: 'Plaza de Toros', categoria: 'hipico', confirmado: false },

  { id: 'alborada', fecha: '2027-01-15', hora: '04:00', titulo: 'Alborada con marimba y juegos pirotécnicos', lugar: 'Atrio de la iglesia', categoria: 'fe', confirmado: false },
  { id: 'misa-solemne', fecha: '2027-01-15', hora: '10:00', titulo: 'Misa solemne en honor al Santo Patrono', lugar: 'Iglesia parroquial', categoria: 'fe', confirmado: false, destacado: true, detalle: 'El mero día de la feria titular: Taxisco se reúne en fe y gratitud.' },
  { id: 'hermanos-rosario', fecha: '2027-01-15', hora: '20:00', titulo: 'Gran Concierto · Los Hermanos Rosario', lugar: 'Estadio Municipal', categoria: 'musica', confirmado: true, destacado: true, detalle: '¡Confirmados! La leyenda del merengue llega a Taxisco para la noche más grande de la feria.' },

  { id: 'caravana', fecha: '2027-01-16', hora: '09:00', titulo: 'Caravana de motoristas', lugar: 'Calles principales del municipio', categoria: 'social', confirmado: false },
  { id: 'adultos-mayores', fecha: '2027-01-16', hora: '12:00', titulo: 'Almuerzo para nuestros adultos mayores', lugar: 'Estadio Municipal', categoria: 'social', confirmado: false },
  { id: 'clausura', fecha: '2027-01-16', hora: '19:00', titulo: 'Concierto de clausura', lugar: 'Estadio Municipal', categoria: 'musica', confirmado: false },
]

const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']

export function infoDia(fecha: string) {
  const [y, m, d] = fecha.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d))
  return { num: d, dia: DIAS[dt.getUTCDay()], corto: DIAS[dt.getUTCDay()].slice(0, 3), mes: 'Enero' }
}

export function hora12(h: string) {
  const [hh, mm] = h.split(':').map(Number)
  const suf = hh >= 12 ? 'p. m.' : 'a. m.'
  const h12 = hh % 12 === 0 ? 12 : hh % 12
  return `${h12}:${String(mm).padStart(2, '0')} ${suf}`
}

export const FECHAS = Array.from(new Set(EVENTOS.map((e) => e.fecha))).sort()

/** Descarga un .ics para agregar el evento al calendario del teléfono */
export function descargarICS(e: Evento) {
  const [y, m, d] = e.fecha.split('-')
  const [hh, mm] = e.hora.split(':')
  const ini = `${y}${m}${d}T${hh}${mm}00`
  const finH = String(Math.min(23, Number(hh) + 2)).padStart(2, '0')
  const fin = `${y}${m}${d}T${finH}${mm}00`
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Taxifer 2027//ES', 'BEGIN:VEVENT',
    `UID:${e.id}@taxifer2027`, `DTSTART;TZID=America/Guatemala:${ini}`, `DTEND;TZID=America/Guatemala:${fin}`,
    `SUMMARY:${e.titulo} · Taxifer 2027`, `LOCATION:${e.lugar}, Taxisco, Santa Rosa`,
    `DESCRIPTION:${e.detalle ?? 'Feria Titular de Taxisco 2027'}`, 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `taxifer2027-${e.id}.ics` })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
