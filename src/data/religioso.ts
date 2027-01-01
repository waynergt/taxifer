/* =====================================================================
   PROGRAMA RELIGIOSO · Parroquia San Miguel Arcángel, 1 al 16 de enero
   Transcrito del volante de la parroquia. El volante dice "Viernes 16",
   pero el 16 de enero de 2027 es sábado.
   Los actos principales también están en feria.ts → EVENTOS.
   ===================================================================== */

export interface Acto {
  hora?: string // 24h HH:MM · sin hora = "Seguidamente"
  texto: string // por quién es la Eucaristía, o el nombre del acto especial
  lema?: string // otra dedicatoria: "Ofrece", "Por el eterno descanso del alma de"
  nota?: string
  especial?: boolean // no es una Eucaristía por intenciones: sale resaltado
}

export const PARROQUIA = {
  nombre: 'Parroquia San Miguel Arcángel',
  diocesis: 'Diócesis de Santa Rosa de Lima',
  honor: 'Santo Cristo de la Divina Aparición de Taxisco',
}

export const RELIGIOSO: { fecha: string; actos: Acto[] }[] = [
  {
    fecha: '2027-01-01',
    actos: [
      { hora: '10:00', texto: 'la familia Franco Granados' },
      { hora: '18:00', texto: 'Aida López' },
    ],
  },
  {
    fecha: '2027-01-02',
    actos: [
      { hora: '10:00', texto: 'la familia de Ana Virginia López' },
      { hora: '18:00', texto: 'la familia de Isabel Castillo' },
    ],
  },
  {
    fecha: '2027-01-03',
    actos: [
      { hora: '07:00', texto: 'la familia Sánchez Chacón', lema: 'Ofrece' },
      { hora: '10:00', texto: 'Aleyda Pérez y familia' },
      { hora: '18:00', texto: 'la familia de Ana Sipac' },
    ],
  },
  {
    fecha: '2027-01-04',
    actos: [
      { hora: '10:00', texto: 'Marina Barrios Figueroa', lema: 'Por el eterno descanso del alma de' },
      { hora: '18:00', texto: 'la familia Sicajau Turuy' },
    ],
  },
  {
    fecha: '2027-01-05',
    actos: [
      { hora: '10:00', texto: 'la Comunidad Misionera Colonia Belén', lema: 'Ofrece' },
      { hora: '18:00', texto: 'la Licda. Guadalupe Monterroso y familia' },
    ],
  },
  {
    fecha: '2027-01-06',
    actos: [
      { hora: '10:00', texto: 'la familia González Arévalo' },
      { hora: '18:00', texto: 'la familia Recinos Gómez', nota: 'Y por el alma de Mirian Recinos (Q. E. P. D.)' },
    ],
  },
  {
    fecha: '2027-01-07',
    actos: [
      { hora: '07:00', texto: 'Exposición del Santísimo', nota: 'Todo el día', especial: true },
      { hora: '10:00', texto: 'Ana Lucrecia Calderón, familia Lara Veliz', nota: 'Y por el alma de Olinda González (Q. E. P. D.)' },
      { hora: '18:00', texto: 'la familia De la Rosa Hernández' },
    ],
  },
  {
    fecha: '2027-01-08',
    actos: [
      { hora: '10:00', texto: 'las familias de Barrio Calvario y Santa Lucía' },
      { hora: '18:00', texto: 'Sarita Vásquez y familia' },
    ],
  },
  {
    fecha: '2027-01-09',
    actos: [
      { hora: '10:00', texto: 'las familias del Barrio San Miguel Río Grande y la familia Castro Ramírez' },
      { hora: '18:00', texto: 'la familia de Etelvina Santos' },
    ],
  },
  {
    fecha: '2027-01-10',
    actos: [
      { hora: '07:00', texto: 'Virginia Elizabeth Mendoza Bonilla y familia', nota: 'Y por las intenciones de la Comunidad Misionera Lindora' },
      { hora: '10:00', texto: 'la familia de Ofelia Lemus' },
      { hora: '18:00', texto: 'la familia Tuna Gallardo' },
    ],
  },
  {
    fecha: '2027-01-11',
    actos: [
      { hora: '10:00', texto: 'Inauguración de Feria', nota: 'Eucaristía ofrecida por la familia Gaitán Aguilera', especial: true },
      { hora: '18:00', texto: 'la Comunidad Misionera San Miguel Centro', lema: 'Ofrece' },
    ],
  },
  {
    fecha: '2027-01-12',
    actos: [
      { hora: '15:00', texto: 'Salida de la Solemne Procesión', nota: 'De la Réplica del Santo Cristo de Taxisco, de la comunidad Cacahuito hacia el templo parroquial San Miguel Arcángel', especial: true },
      { hora: '18:30', texto: 'Isabel Cano y familia, Cony Leal y familia, familia Pérez Mejicanos', nota: 'Y por las intenciones de Nancy González y familia' },
    ],
  },
  {
    fecha: '2027-01-13',
    actos: [
      { hora: '10:00', texto: 'Ofelia Aguilar Castillo y familia' },
      { hora: '18:00', texto: 'la familia Hurtado de la Cruz', nota: 'Y las intenciones de Everilda Gómez Hernández' },
    ],
  },
  {
    fecha: '2027-01-14',
    actos: [
      { hora: '10:00', texto: 'Ana Lucrecia Santos y familia' },
      { hora: '17:00', texto: 'Exposición del Santísimo', especial: true },
      { hora: '18:00', texto: 'la familia López Leal' },
    ],
  },
  {
    fecha: '2027-01-15',
    actos: [
      { hora: '04:30', texto: 'Alegre alborada', nota: 'En honor a la Consagrada Imagen del Santo Cristo de Taxisco. Ofrecida por la comunidad de Lindora', especial: true },
      { hora: '06:00', texto: 'Rezo de Laudes', especial: true },
      { hora: '09:00', texto: 'Eucaristía presidida por Monseñor José Cayetano Parra Novo, O. P.', nota: 'Por la salud y las intenciones de la familia González Leal y de la familia de Ada Díaz Hernández', especial: true },
      { hora: '18:00', texto: 'la familia Vásquez Carrillo, del Arenal' },
      { texto: 'Solemne Procesión', nota: 'Con la Réplica del Santo Cristo de Taxisco, por las principales calles del municipio, con música de viento', especial: true },
    ],
  },
  {
    fecha: '2027-01-16',
    actos: [
      { hora: '10:00', texto: 'Francisca Lutín y familia Medio Castillo' },
      { hora: '18:00', texto: 'Emora Verlaine y familia' },
    ],
  },
]

/** Albas de las 5:00 a. m.: quién ofrece la de cada día, del 1 al 15 de enero */
export const ALBAS = [
  'Ana Sipac y familia',
  'Aida López',
  'Aleyda Pérez y familia',
  'Elías Hernández',
  'Ofelia Lemus y familia',
  'Jorge Nery Leal y familia',
  'Rina Manrique',
  'Familia Medio Castillo',
  'Etelvina Santos',
  'Minita Escobar y familia',
  'Familia Gaitán Aguilera',
  'Familia Moreno Leal',
  'Emora Verlaine',
  'Familia Sicajau Turuy',
  'Comunidad Misionera de Lindora',
]
