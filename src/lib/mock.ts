// Datos ficticios para el prototipo visual. No representan personas reales.
export const pacientes = [
  { id: "p1", alias: "Tomás R.", edad: 9, color: "bg-sage-soft", proxima: "Jue 27 · 16:00", asignadas: 3 },
  { id: "p2", alias: "Martina L.", edad: 14, color: "bg-clay-soft", proxima: "Vie 28 · 11:30", asignadas: 2 },
  { id: "p3", alias: "Benjamín S.", edad: 7, color: "bg-sand", proxima: "Lun 1 · 15:00", asignadas: 4 },
  { id: "p4", alias: "Sofía M.", edad: 16, color: "bg-sage-soft", proxima: "Mar 2 · 17:30", asignadas: 1 },
  { id: "p5", alias: "Lucas P.", edad: 11, color: "bg-clay-soft", proxima: "Mié 3 · 10:00", asignadas: 2 },
];

export const sesiones = [
  { dia: "Jueves 26", hora: "10:00", paciente: "Lucas P.", modalidad: "Sala interactiva" },
  { dia: "Jueves 26", hora: "16:00", paciente: "Tomás R.", modalidad: "Presencial" },
  { dia: "Viernes 27", hora: "11:30", paciente: "Martina L.", modalidad: "Sala interactiva" },
  { dia: "Lunes 30", hora: "15:00", paciente: "Benjamín S.", modalidad: "Presencial" },
  { dia: "Martes 1", hora: "17:30", paciente: "Sofía M.", modalidad: "Sala interactiva" },
];

export type Recurso = { id: string; titulo: string; tipo: string; edad: string; minutos: number; descripcion: string };
export const recursos: Recurso[] = [
  { id: "r1", titulo: "Termómetro de emociones", tipo: "Ejercicio", edad: "6–12", minutos: 10, descripcion: "Identificar la intensidad de lo que sentimos." },
  { id: "r2", titulo: "Respiración del globo", tipo: "Relajación", edad: "5–10", minutos: 5, descripcion: "Respiración guiada con imágenes simples." },
  { id: "r3", titulo: "Diario de la semana", tipo: "Registro", edad: "12–18", minutos: 15, descripcion: "Anotar momentos destacados de cada día." },
  { id: "r4", titulo: "Mapa de fortalezas", tipo: "Ejercicio", edad: "10–18", minutos: 20, descripcion: "Reconocer cualidades propias con ejemplos." },
  { id: "r5", titulo: "Cuento: la nube gris", tipo: "Lectura", edad: "5–9", minutos: 8, descripcion: "Relato breve para conversar sobre la tristeza." },
  { id: "r6", titulo: "Escaneo corporal", tipo: "Relajación", edad: "10–18", minutos: 12, descripcion: "Audio guiado de atención al cuerpo." },
];

export const emociones = [
  { nombre: "Alegría", emoji: "☀️", tono: "bg-sand" },
  { nombre: "Calma", emoji: "🌿", tono: "bg-sage-soft" },
  { nombre: "Tristeza", emoji: "🌧️", tono: "bg-muted" },
  { nombre: "Enojo", emoji: "🔥", tono: "bg-clay-soft" },
  { nombre: "Miedo", emoji: "🌙", tono: "bg-secondary" },
  { nombre: "Sorpresa", emoji: "✨", tono: "bg-sand" },
  { nombre: "Vergüenza", emoji: "🍂", tono: "bg-clay-soft" },
  { nombre: "Orgullo", emoji: "🌻", tono: "bg-sage-soft" },
];
