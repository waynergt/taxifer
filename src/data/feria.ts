/* =====================================================================
   DATOS DE LA FERIA · editar aquí y se actualiza la web y la revista
   ===================================================================== */

export const FERIA = {
  nombre: 'Taxifer',
  anio: 2027,
  lema: 'Con fe, tradición y el corazón de Taxisco',
  inicio: '2027-01-11T00:00:00-06:00', // inicio de la cuenta regresiva
  fechasTexto: '11 al 16 de enero, 2027',
  diaPrincipal: '15 de enero',
  lugar: 'Taxisco, Santa Rosa, Guatemala',
  organiza: 'Municipalidad de Taxisco',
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

/** false = la web dice “Muy pronto” en lugar de la revista. Al terminarla, cambiar a true. */
export const REVISTA_LISTA: boolean = false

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
  hora?: string // 24h  HH:MM · sin hora = "Hora por confirmar"
  titulo: string
  lugar: string
  categoria: Categoria
  confirmado: boolean
  destacado?: boolean
  detalle?: string
  etiquetas?: string[] // "Entrada gratis", "Traje formal"…
  boletos?: { url: string; texto: string }
  invitacion?: string // nombre en public/invitaciones (.webp para mostrar, .jpg para descargar)
}

/* confirmado: true  = dato dado por la organización
   confirmado: false = provisional (viene del programa del año pasado) y sale "Por confirmar" */
export const EVENTOS: Evento[] = [
  { id: 'inauguracion', fecha: '2027-01-11', hora: '10:00', titulo: 'Inauguración de Feria', lugar: 'Parroquia San Miguel Arcángel', categoria: 'fe', confirmado: true, detalle: 'Con la Santa Eucaristía, ofrecida por la familia Gaitán Aguilera.' },
  { id: 'coronacion', fecha: '2027-01-11', hora: '19:00', titulo: 'Coronación de las Señoritas Taxifer 2027', lugar: 'Salón Municipal', categoria: 'cultura', confirmado: true, destacado: true, detalle: 'Al finalizar, baile con la Marimba Orquesta Sonora Sensación.', etiquetas: ['Entrada gratis'], invitacion: '11-coronacion' },

  { id: 'copa-12', fecha: '2027-01-12', hora: '10:00', titulo: 'Cuadrangular Copa 12', lugar: 'Estadio Municipal', categoria: 'deporte', confirmado: true, detalle: 'Deportivo Las Palmas (Astillero), Willy y sus Amigos (Playa), Real Tempisque (Montaña) y Deportivo Lecheros RS (Central).', invitacion: '12-copa-12' },
  { id: 'tiro-con-arco', fecha: '2027-01-12', hora: '14:00', titulo: 'Presentación de la Academia Municipal de Tiro con Arco', lugar: 'Estadio Municipal', categoria: 'deporte', confirmado: true, invitacion: '12-tiro-con-arco' },
  { id: 'procesion-12', fecha: '2027-01-12', hora: '15:00', titulo: 'Solemne Procesión de la Réplica del Santo Cristo de Taxisco', lugar: 'Sale de la comunidad Cacahuito', categoria: 'fe', confirmado: true, detalle: 'Hacia el templo parroquial San Miguel Arcángel.' },
  { id: 'baile-social', fecha: '2027-01-12', hora: '20:00', titulo: 'Baile Social con Ecos Manzaneros', lugar: 'Salón Municipal', categoria: 'musica', confirmado: true, destacado: true, detalle: 'Noche de gala con la Marimba Orquesta Ecos Manzaneros.', etiquetas: ['Entrada gratis', 'Traje formal'], invitacion: '12-baile-social' },

  { id: 'futbol-u12-u14', fecha: '2027-01-13', hora: '09:00', titulo: 'Fútbol U12 y U14', lugar: 'Estadio Municipal', categoria: 'deporte', confirmado: true, detalle: 'Academia José Aguilar (Calancha), aldea Monterrico, aldea El Pumpo, San Miguel Jr. y aldea Cacahuito.', invitacion: '13-futbol-u12-y-u14' },
  { id: 'hipico', fecha: '2027-01-13', hora: '10:00', titulo: 'Tradicional Desfile Hípico', lugar: 'Salida: El Trébol (La Crucita)', categoria: 'hipico', confirmado: true, destacado: true, detalle: 'Recorre la calle principal hacia barrio El Calvario y la Colonia Castillo, y termina frente a la escuela federal. Cuadras y caballistas: confirmar participación al 5525 4914. No se permiten armas largas.', invitacion: '13-desfile-hipico' },
  { id: 'rodeo-1', fecha: '2027-01-13', hora: '17:00', titulo: 'Rodeos MTN y Ganadería FJB', lugar: 'Coliseo Municipal', categoria: 'hipico', confirmado: true, detalle: 'Primera de dos tardes de rodeo.', invitacion: '13-rodeo' },
  { id: 'fm-zacapa', fecha: '2027-01-13', hora: '20:00', titulo: 'Baile con FM de Zacapa', lugar: 'Salón Municipal', categoria: 'musica', confirmado: true, detalle: 'Taxisco, ¡todos a bailar!', etiquetas: ['Entrada gratis'], invitacion: '13-fm-de-zacapa' },

  { id: 'rodeo-2', fecha: '2027-01-14', hora: '17:00', titulo: 'Rodeos MTN y Ganadería FJB · Segunda fecha', lugar: 'Coliseo Municipal', categoria: 'hipico', confirmado: true, detalle: 'Vuelve el rodeo al Coliseo Municipal.', invitacion: '14-rodeo' },
  { id: 'exposicion-14', fecha: '2027-01-14', hora: '17:00', titulo: 'Exposición del Santísimo', lugar: 'Parroquia San Miguel Arcángel', categoria: 'fe', confirmado: true },
  { id: 'baloncesto', fecha: '2027-01-14', hora: '18:00', titulo: 'Cuadrangular de Baloncesto masculino', lugar: 'Salón Municipal', categoria: 'deporte', confirmado: true, detalle: 'Cimarrones (Taxisco), Brujos (Guazacapán), Monterrico (Taxisco) y Pillos (Barberena).', invitacion: '14-baloncesto' },

  { id: 'alborada', fecha: '2027-01-15', hora: '04:30', titulo: 'Alegre alborada', lugar: 'Parroquia San Miguel Arcángel', categoria: 'fe', confirmado: true, detalle: 'En honor a la Consagrada Imagen del Santo Cristo de Taxisco. Ofrecida por la comunidad de Lindora.' },
  { id: 'laudes', fecha: '2027-01-15', hora: '06:00', titulo: 'Rezo de Laudes', lugar: 'Parroquia San Miguel Arcángel', categoria: 'fe', confirmado: true },
  { id: 'misa-solemne', fecha: '2027-01-15', hora: '09:00', titulo: 'Santa Eucaristía presidida por Monseñor José Cayetano Parra Novo, O. P.', lugar: 'Parroquia San Miguel Arcángel', categoria: 'fe', confirmado: true, detalle: 'El mero día de la feria titular: Taxisco se reúne en fe y gratitud.' },
  { id: 'procesion-15', fecha: '2027-01-15', hora: '18:00', titulo: 'Santa Eucaristía y Solemne Procesión', lugar: 'Parroquia San Miguel Arcángel', categoria: 'fe', confirmado: true, detalle: 'Después de la Eucaristía, la Réplica del Santo Cristo de Taxisco recorre las principales calles del municipio, con música de viento.' },
  { id: 'hermanos-rosario', fecha: '2027-01-15', hora: '20:00', titulo: 'Concierto internacional · Los Hermanos Rosario', lugar: 'Estadio Municipal', categoria: 'musica', confirmado: true, destacado: true, detalle: 'Alternando con Banda Vega y Luz Alvarado. Boletos en tuboleto.com y en la Municipalidad de Taxisco.', etiquetas: ['Mesa VIP Q500', 'General gradas Q250'], boletos: { url: 'https://tuboleto.com', texto: 'Comprar boletos' }, invitacion: '15-hermanos-rosario' },

  { id: 'desfile-tradiciones', fecha: '2027-01-16', hora: '09:00', titulo: 'Primer Desfile de las Tradiciones Taxistecas', lugar: 'Salida: Cementerio Municipal · Llegada: Estadio Municipal', categoria: 'cultura', confirmado: true, destacado: true, detalle: 'Presentado por los Taxistecos Ausentes. Con David Humberto Ordóñez, “El Beto, el Mariachi”, y Marcela Lemus; cuadra de floreadores de Ingliberto Villegas, Baile del Chocolate, Baile del Torito, marimba, Batucada Gallo, carros modernizados y motos bikers.', invitacion: '16-desfile-tradiciones' },
  { id: 'aparatos-apoyo', fecha: '2027-01-16', hora: '11:00', titulo: 'Entrega de aparatos de apoyo', lugar: 'Estadio Municipal', categoria: 'social', confirmado: true, detalle: 'Sillas de ruedas, andadores y bastones para las personas de la tercera edad.', invitacion: '16-actividades-estadio' },
  { id: 'adultos-mayores', fecha: '2027-01-16', hora: '12:00', titulo: 'Almuerzo, juegos y piñatas', lugar: 'Estadio Municipal', categoria: 'social', confirmado: true, detalle: 'Almuerzo para los participantes y las personas de la tercera edad, con juegos recreativos y piñatas para los niños.', invitacion: '16-actividades-estadio' },
  { id: 'jhosse-lora', fecha: '2027-01-16', hora: '19:00', titulo: 'Gran concierto · Los Jhosse Lora', lugar: 'Estadio Municipal', categoria: 'musica', confirmado: true, destacado: true, detalle: 'Alternando con Lalo Tzul y su Marimba Orquesta. Con nuestros Taxistecos Ausentes: para los que están lejos y para los que vuelven a casa.', etiquetas: ['Entrada gratis'], invitacion: '16-los-jhosse-lora' },
]

/** Quedan actividades sin confirmar (muestra el aviso en la web y la revista) */
export const HAY_PENDIENTES = EVENTOS.some((e) => !e.confirmado)

export interface Invitacion { archivo: string; titulo: string; fecha: string }

/** Invitaciones oficiales listas para compartir (public/invitaciones) */
export const INVITACIONES: Invitacion[] = [
  { archivo: '11-coronacion', titulo: 'Coronación de las Señoritas Taxifer', fecha: '11 de enero' },
  { archivo: '12-al-14-deportes', titulo: 'Deportes · Taxisco se pone la camiseta', fecha: '12 al 14 de enero' },
  { archivo: '12-al-14-programa-deportivo', titulo: 'Programa de Deportes', fecha: '12 al 14 de enero' },
  { archivo: '12-copa-12', titulo: 'Cuadrangular Copa 12', fecha: '12 de enero' },
  { archivo: '12-tiro-con-arco', titulo: 'Tiro con Arco', fecha: '12 de enero' },
  { archivo: '12-baile-social', titulo: 'Baile Social', fecha: '12 de enero' },
  { archivo: '13-futbol-u12-y-u14', titulo: 'Fútbol U12 y U14', fecha: '13 de enero' },
  { archivo: '13-desfile-hipico', titulo: 'Desfile Hípico', fecha: '13 de enero' },
  { archivo: '13-desfile-hipico-taxisco-te-recibe', titulo: 'Desfile Hípico · Taxisco te recibe', fecha: '13 de enero' },
  { archivo: '13-desfile-hipico-cuadras', titulo: 'Desfile Hípico · Cuadras y caballistas', fecha: '13 de enero' },
  { archivo: '13-desfile-hipico-alegria', titulo: 'Desfile Hípico · Rienda suelta', fecha: '13 de enero' },
  { archivo: '13-rodeo', titulo: 'Rodeo', fecha: '13 de enero' },
  { archivo: '13-fm-de-zacapa', titulo: 'FM de Zacapa', fecha: '13 de enero' },
  { archivo: '13-y-14-rodeo', titulo: 'Rodeo · Alístate', fecha: '13 y 14 de enero' },
  { archivo: '13-y-14-rodeo-payasito', titulo: 'Rodeo · Risas y emoción', fecha: '13 y 14 de enero' },
  { archivo: '14-rodeo', titulo: 'Rodeo · Segunda fecha', fecha: '14 de enero' },
  { archivo: '14-baloncesto', titulo: 'Cuadrangular de Baloncesto', fecha: '14 de enero' },
  { archivo: '15-hermanos-rosario', titulo: 'Los Hermanos Rosario', fecha: '15 de enero' },
  { archivo: '16-desfile-tradiciones', titulo: 'Desfile de las Tradiciones', fecha: '16 de enero' },
  { archivo: '16-artistas-invitados', titulo: 'Desfile · Artistas e invitados', fecha: '16 de enero' },
  { archivo: '16-actividades-estadio', titulo: 'Actividades en el estadio', fecha: '16 de enero' },
  { archivo: '16-los-jhosse-lora', titulo: 'Los Jhosse Lora', fecha: '16 de enero' },
  { archivo: '16-los-jhosse-lora-estudio', titulo: 'Los Jhosse Lora y Lalo Tzul', fecha: '16 de enero' },
]

/** Imágenes de los dos programas, para ver y descargar (public/invitaciones) */
export const IMAGENES_GENERAL: Invitacion[] = [
  { archivo: 'programa-general-0-portada', titulo: 'Programa general de actividades', fecha: '11 al 16 de enero' },
  { archivo: 'programa-general-7-todo-de-un-vistazo', titulo: 'Todo de un vistazo', fecha: '11 al 16 de enero' },
  { archivo: 'programa-general-1-lunes-11-de-enero', titulo: 'Programa del lunes', fecha: '11 de enero' },
  { archivo: 'programa-general-2-martes-12-de-enero', titulo: 'Programa del martes', fecha: '12 de enero' },
  { archivo: 'programa-general-3-miercoles-13-de-enero', titulo: 'Programa del miércoles', fecha: '13 de enero' },
  { archivo: 'programa-general-4-jueves-14-de-enero', titulo: 'Programa del jueves', fecha: '14 de enero' },
  { archivo: 'programa-general-5-viernes-15-de-enero', titulo: 'Programa del viernes', fecha: '15 de enero' },
  { archivo: 'programa-general-6-sabado-16-de-enero', titulo: 'Programa del sábado', fecha: '16 de enero' },
]
export const IMAGENES_RELIGIOSO: Invitacion[] = [
  { archivo: 'programa-religioso-0-portada', titulo: 'Programa religioso', fecha: '1 al 16 de enero' },
  { archivo: 'programa-religioso-1-del-1-al-4-de-enero', titulo: 'Programa religioso', fecha: '1 al 4 de enero' },
  { archivo: 'programa-religioso-2-del-5-al-8-de-enero', titulo: 'Programa religioso', fecha: '5 al 8 de enero' },
  { archivo: 'programa-religioso-3-del-9-al-11-de-enero', titulo: 'Programa religioso', fecha: '9 al 11 de enero' },
  { archivo: 'programa-religioso-4-del-12-al-14-de-enero', titulo: 'Programa religioso', fecha: '12 al 14 de enero' },
  { archivo: 'programa-religioso-5-15-y-16-de-enero', titulo: 'Programa religioso', fecha: '15 y 16 de enero' },
  { archivo: 'programa-religioso-6-albas-del-1-al-15-de-enero', titulo: 'Albas, 5:00 a. m.', fecha: '1 al 15 de enero' },
]

const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']

export function infoDia(fecha: string) {
  const [y, m, d] = fecha.split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d))
  return { num: d, dia: DIAS[dt.getUTCDay()], corto: DIAS[dt.getUTCDay()].slice(0, 3), mes: 'Enero' }
}

export function hora12(h?: string) {
  if (!h) return 'Hora por confirmar'
  const [hh, mm] = h.split(':').map(Number)
  const suf = hh >= 12 ? 'p. m.' : 'a. m.'
  const h12 = hh % 12 === 0 ? 12 : hh % 12
  return `${h12}:${String(mm).padStart(2, '0')} ${suf}`
}

export const FECHAS = Array.from(new Set(EVENTOS.map((e) => e.fecha))).sort()

/** Descarga un .ics para agregar el evento al calendario del teléfono */
export function descargarICS(e: Evento) {
  const [y, m, d] = e.fecha.split('-')
  let cuando = [`DTSTART;VALUE=DATE:${y}${m}${d}`] // sin hora: todo el día
  if (e.hora) {
    const [hh, mm] = e.hora.split(':')
    const finH = String(Math.min(23, Number(hh) + 2)).padStart(2, '0')
    cuando = [`DTSTART;TZID=America/Guatemala:${y}${m}${d}T${hh}${mm}00`, `DTEND;TZID=America/Guatemala:${y}${m}${d}T${finH}${mm}00`]
  }
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Taxifer 2027//ES', 'BEGIN:VEVENT',
    `UID:${e.id}@taxifer2027`, ...cuando,
    `SUMMARY:${e.titulo} · Taxifer 2027`, `LOCATION:${e.lugar}, Taxisco, Santa Rosa`,
    `DESCRIPTION:${e.detalle ?? 'Feria Titular de Taxisco 2027'}`, 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `taxifer2027-${e.id}.ics` })
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
