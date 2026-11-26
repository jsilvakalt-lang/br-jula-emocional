import type { EmocionId } from "@/lib/emociones";

export const salaTabs = ["pizarra", "tarjetas", "ruleta", "conocernos", "mapa", "semaforo", "memoria"] as const;
export type SalaTab = (typeof salaTabs)[number];

export type AreaId = "conocerme" | "comprender" | "regularme" | "conectar";
export const areas: { id: AreaId; numero: number; nombre: string; fondo: string; cara: EmocionId; temas: string[] }[] = [
  { id: "conocerme", numero: 1, nombre: "Conocerme y valorarme", fondo: "bg-sand", cara: "alegria", temas: ["Identidad y autoconocimiento", "Autoestima y autoconcepto", "Fortalezas y recursos personales", "Intereses, gustos y valores"] },
  { id: "comprender", numero: 2, nombre: "Comprender lo que me pasa", fondo: "bg-sage-soft", cara: "sorpresa", temas: ["Emociones y reconocimiento emocional", "Pensamientos y sensaciones corporales", "Situaciones, pensamientos, emociones y conductas", "Flexibilidad cognitiva"] },
  { id: "regularme", numero: 3, nombre: "Regularme y afrontar", fondo: "bg-clay-soft", cara: "calma", temas: ["Regulación emocional", "Tolerancia al malestar", "Respiración y relajación", "Estrategias de afrontamiento", "Resolución de problemas"] },
  { id: "conectar", numero: 4, nombre: "Conectar con otros", fondo: "bg-secondary", cara: "verguenza", temas: ["Familia y vínculos significativos", "Amistades y relaciones sociales", "Empatía y habilidades sociales", "Comunicación asertiva y límites", "Redes de apoyo"] },
];

/** Actividades de la sala. `sala` indica la pestaña que la abre; sin `sala` = aún en preparación. */
export type Actividad = { id: string; nombre: string; area: AreaId; tema: string; descripcion: string; edades: string; portada: EmocionId[]; sala?: SalaTab };

export const actividades: Actividad[] = [
  { id: "conocernos", sala: "conocernos", nombre: "Cartas para conocernos", area: "conocerme", tema: "Intereses, gustos y valores", descripcion: "Preguntas por categorías para fortalecer el vínculo, una carta a la vez.", edades: "4 a 18 años", portada: ["alegria", "sorpresa"] },
  { id: "pizarra", sala: "pizarra", nombre: "Pizarra digital", area: "conocerme", tema: "Identidad y autoconocimiento", descripcion: "Dibuja, escribe y crea formas libremente.", edades: "4 a 18 años", portada: ["alegria"] },
  { id: "fortalezas", nombre: "Mapa de fortalezas", area: "conocerme", tema: "Fortalezas y recursos personales", descripcion: "Reconocer cualidades propias con ejemplos.", edades: "8 a 18 años", portada: ["calma"] },
  { id: "tarjetas", sala: "tarjetas", nombre: "Tarjetas de emociones", area: "comprender", tema: "Emociones y reconocimiento emocional", descripcion: "Nueve emociones ilustradas con su significado y preguntas para explorar.", edades: "4 a 18 años", portada: ["alegria", "tristeza", "enojo"] },
  { id: "ruleta", sala: "ruleta", nombre: "Ruleta de emociones", area: "comprender", tema: "Emociones y reconocimiento emocional", descripcion: "Gira la ruleta y conversa sobre la emoción que salga.", edades: "4 a 18 años", portada: ["sorpresa", "verguenza", "calma"] },
  { id: "memoria", sala: "memoria", nombre: "Memoria de emociones", area: "comprender", tema: "Emociones y reconocimiento emocional", descripcion: "Encuentra los pares y nombra cada emoción.", edades: "4 a 11 años", portada: ["calma", "miedo"] },
  { id: "mapa", sala: "mapa", nombre: "Termómetro y mapa corporal", area: "comprender", tema: "Pensamientos y sensaciones corporales", descripcion: "Marca en la figura dónde sientes una emoción y qué tan intensa es.", edades: "4 a 18 años", portada: ["ansiedad", "frustracion"] },
  { id: "semaforo", sala: "semaforo", nombre: "Semáforo de las emociones", area: "regularme", tema: "Regulación emocional", descripcion: "Paro, pienso y actúo, con situaciones cotidianas para practicar.", edades: "4 a 18 años", portada: ["enojo", "calma"] },
  { id: "globo", nombre: "Respiración del globo", area: "regularme", tema: "Respiración y relajación", descripcion: "Respiración guiada con imágenes simples.", edades: "4 a 11 años", portada: ["calma"] },
  { id: "red", nombre: "Mi red de apoyo", area: "conectar", tema: "Redes de apoyo", descripcion: "Identificar personas y lugares que ayudan.", edades: "4 a 18 años", portada: ["alegria", "calma"] },
  { id: "decir-no", nombre: "Decir que no con respeto", area: "conectar", tema: "Comunicación asertiva y límites", descripcion: "Practicar formas de poner límites.", edades: "8 a 18 años", portada: ["verguenza"] },
];
