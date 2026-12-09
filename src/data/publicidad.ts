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
  coronacion: ['Elección y coronación', 'Reina Taxifer 2027'],
  inauguracion: ['Misa de acción de gracias', 'Inauguración oficial'],
  hipico: ['Tradicional', 'Desfile Hípico'],
  'rodeo-1': ['Gran', 'Jaripeo y Rodeo'],
  'futbol-master': ['Cuadrangular', 'Fútbol Máster'],
  'copa-12': ['Tradicional', 'Copa 12 de Enero'],
  'baile-social': ['Noche de gala', 'Baile Social'],
  baloncesto: ['Cuadrangular', 'Baloncesto'],
  'rodeo-2': ['Segunda noche', 'Jaripeo y Rodeo'],
  alborada: ['Al Santo Patrono', 'Alborada'],
  'misa-solemne': ['Día principal', 'Misa Solemne'],
  'hermanos-rosario': ['Gran concierto', 'Los Hermanos Rosario'],
  caravana: ['Gran', 'Caravana de Motoristas'],
  'adultos-mayores': ['Con cariño', 'Almuerzo Adulto Mayor'],
  clausura: ['Gran', 'Concierto de Clausura'],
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
    hora: `${e.hora} Hrs.`,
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
    diaSemana: 'Del 9 al 16',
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
    dia: '09',
    diaSemana: 'Sábado',
    mes: 'Enero',
    hora: '19:00 Hrs.',
    lugar: 'Salón Municipal',
  },
]

export const PIE_INSTITUCIONAL = 'Administración 2024 — 2028'
