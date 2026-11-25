import type { EmocionId } from "@/lib/emociones";

export const salaTabs = ["pizarra", "tarjetas", "ruleta", "conocernos", "mapa", "semaforo", "memoria"] as const;
export type SalaTab = (typeof salaTabs)[number];

export const categorias = ["Conocernos", "Identificar emociones", "Explorar y conversar", "Regular emociones", "Autoconocimiento", "Expresión y creatividad"] as const;

export type Actividad = { id: SalaTab; nombre: string; categoria: (typeof categorias)[number]; descripcion: string; edad: string; portada: EmocionId[] };

export const actividades: Actividad[] = [
  { id: "conocernos", nombre: "Cartas para conocernos", categoria: "Conocernos", descripcion: "Preguntas por categorías para fortalecer el vínculo, una carta a la vez.", edad: "Todas las edades · 3 niveles", portada: ["alegria", "sorpresa"] },
  { id: "tarjetas", nombre: "Tarjetas de emociones", categoria: "Identificar emociones", descripcion: "Nueve emociones ilustradas con su significado y preguntas para explorar.", edad: "5 a 18 años", portada: ["alegria", "tristeza", "enojo"] },
  { id: "memoria", nombre: "Memoria de emociones", categoria: "Identificar emociones", descripcion: "Encuentra los pares y nombra cada emoción.", edad: "5 a 12 años", portada: ["calma", "miedo"] },
  { id: "ruleta", nombre: "Ruleta de emociones", categoria: "Explorar y conversar", descripcion: "Gira la ruleta y conversa sobre la emoción que salga.", edad: "5 a 18 años", portada: ["sorpresa", "verguenza", "calma"] },
  { id: "semaforo", nombre: "Semáforo de las emociones", categoria: "Regular emociones", descripcion: "Paro, pienso y actúo, con situaciones cotidianas para practicar.", edad: "6 a 18 años", portada: ["enojo", "calma"] },
  { id: "mapa", nombre: "Termómetro y mapa corporal", categoria: "Autoconocimiento", descripcion: "Marca en la figura dónde sientes una emoción y qué tan intensa es.", edad: "5 a 18 años", portada: ["ansiedad", "frustracion"] },
  { id: "pizarra", nombre: "Pizarra digital", categoria: "Expresión y creatividad", descripcion: "Dibuja, escribe y crea formas libremente.", edad: "Todas las edades", portada: ["alegria"] },
];
