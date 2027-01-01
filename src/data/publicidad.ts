import { EVENTOS, type Categoria, type Evento } from './feria'

/* Textos de cada publicación. Se generan del programa (feria.ts),
   aquí solo se define cómo se "titula" cada actividad en el post. */

export type Estilo = 'claro' | 'noche' | 'candidata'
export type Formato = 'post' | 'cuadrado' | 'historia'

export const FORMATOS: Record<Formato, { nombre: string; w: number; h: number }> = {
  post: { nombre: 'Post 4:5', w: 1080, h: 1350 },
  cuadrado: { nombre: 'Cuadrado 1:1', w: 1080, h: 1080 },
  historia: { nombre: 'Historia 9:16', w: 1080, h: 1920 },
}

export interface DatosPost {
  id: string
  estilo: Estilo
  categoria: Categoria | 'general'
  ante: string
  titulo: string
  dia: string // "10"
  diaSemana: string // "Domingo"
  mes: string
  hora: string // "10:00 Hrs."
  lugar: string
  nota?: string
  // candidata
  nombre?: string
  apellido?: string
}

const TITULOS: Record<string, [string, string]> = {
  inauguracion: ['Con la Santa Eucaristía', 'Inauguración de Feria'],
  coronacion: ['Coronación de las', 'Señoritas Taxifer 2027'],
  'procesion-12': ['Réplica del Santo Cristo', 'Solemne Procesión'],
  hipico: ['Tradicional', 'Desfile Hípico'],
  'rodeo-1': ['La leyenda del', 'Rodeo MTN y FJB'],
  'copa-12': ['Cuadrangular', 'Copa 12'],
  'tiro-con-arco': ['Academia Municipal', 'Tiro con Arco'],
  'futbol-u12-u14': ['Aquí juega el futuro', 'Fútbol U12 y U14'],
  'baile-social': ['Con Ecos Manzaneros', 'Baile Social'],
  baloncesto: ['Cuadrangular', 'Baloncesto'],
  'fm-zacapa': ['Todos a bailar con', 'FM de Zacapa'],
  'rodeo-2': ['Segunda fecha', 'Rodeo MTN y FJB'],
  'exposicion-14': ['Programa religioso', 'Exposición del Santísimo'],
  alborada: ['Al Santo Cristo de Taxisco', 'Alegre Alborada'],
  laudes: ['El mero día', 'Rezo de Laudes'],
  'misa-solemne': ['Con Monseñor Parra Novo', 'Santa Eucaristía'],
  'procesion-15': ['Santa Eucaristía y', 'Solemne Procesión'],
  'hermanos-rosario': ['Concierto internacional', 'Los Hermanos Rosario'],
  'desfile-tradiciones': ['Primer desfile de las', 'Tradiciones Taxistecas'],
  'aparatos-apoyo': ['Con cariño', 'Entrega de Aparatos de Apoyo'],
  'adultos-mayores': ['Después del desfile', 'Almuerzo, Juegos y Piñatas'],
  'jhosse-lora': ['Gran concierto', 'Los Jhosse Lora'],
}

const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']

export function postDeEvento(e: Evento): DatosPost {
  const [y, m, d] = e.fecha.split('-').map(Number)
  const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  const [ante, titulo] = TITULOS[e.id] ?? ['', e.titulo]
  const nocturno = e.categoria === 'musica'
  return {
    id: e.id,
    estilo: nocturno ? 'noche' : 'claro',
    categoria: e.categoria,
    ante,
    titulo,
    dia: String(d).padStart(2, '0'),
    diaSemana: DIAS[dow],
    mes: 'Enero',
    hora: e.hora ? `${e.hora} Hrs.` : 'Muy pronto',
    lugar: e.lugar,
  }
}

export const POSTS_BASE: DatosPost[] = [
  {
    id: 'lanzamiento',
    estilo: 'noche',
    categoria: 'general',
    ante: 'Feria titular',
    titulo: 'Taxifer 2027',
    dia: '',
    diaSemana: 'Del 11 al 16',
    mes: 'de enero, 2027',
    hora: '¡Te esperamos!',
    lugar: 'Taxisco, Santa Rosa',
  },
  ...EVENTOS.map(postDeEvento),
  {
    id: 'candidata',
    estilo: 'candidata',
    categoria: 'cultura',
    ante: 'Aspirante',
    titulo: 'Reina Taxifer 2027',
    nombre: 'Nombre',
    apellido: 'Apellido',
    nota: 'La elegancia de nuestras raíces, el orgullo de nuestras tradiciones y la ilusión de una nueva generación que celebra la grandeza de Taxisco.',
    dia: '11',
    diaSemana: 'Lunes',
    mes: 'Enero',
    hora: '19:00 Hrs.',
    lugar: 'Salón Municipal',
  },
]

export const PIE_INSTITUCIONAL = 'Administración 2024 — 2028'
