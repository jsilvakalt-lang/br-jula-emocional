import type { Edad, EmocionId } from "@/lib/emociones";

export const salaTabs = ["pizarra", "tarjetas", "ruleta", "conocernos", "mapa", "semaforo", "memoria"] as const;
export type SalaTab = (typeof salaTabs)[number];

export type AreaId = "conocerme" | "comprender" | "regularme" | "conectar";
export const areas: { id: AreaId; numero: number; nombre: string; fondo: string; cara: EmocionId; temas: string[] }[] = [
  { id: "conocerme", numero: 1, nombre: "Conocerme y valorarme", fondo: "bg-sand", cara: "alegria", temas: ["Identidad y autoconocimiento", "Autoestima y autoconcepto", "Fortalezas y recursos personales", "Intereses, gustos y valores"] },
  { id: "comprender", numero: 2, nombre: "Comprender lo que me pasa", fondo: "bg-sage-soft", cara: "sorpresa", temas: ["Emociones y reconocimiento emocional", "Pensamientos y sensaciones corporales", "Situaciones, pensamientos, emociones y conductas", "Flexibilidad cognitiva"] },
  { id: "regularme", numero: 3, nombre: "Regularme y afrontar", fondo: "bg-clay-soft", cara: "calma", temas: ["Regulación emocional", "Tolerancia al malestar", "Respiración y relajación", "Estrategias de afrontamiento", "Resolución de problemas"] },
  { id: "conectar", numero: 4, nombre: "Conectar con otros", fondo: "bg-secondary", cara: "verguenza", temas: ["Familia y vínculos significativos", "Amistades y relaciones sociales", "Empatía y habilidades sociales", "Comunicación asertiva y límites", "Redes de apoyo"] },
];

/** Grupos de edad. Niños: 6 a 11 años. Adolescentes: 12 a 18 años. */
export const gruposEdad: { id: Edad; label: string; rango: string }[] = [
  { id: "ninos", label: "Niños", rango: "6 a 11" },
  { id: "adolescentes", label: "Adolescentes", rango: "12 a 18" },
];

const ambos: Edad[] = ["ninos", "adolescentes"];

/**
 * Catálogo de actividades. `sala` indica la pestaña de la sala que la abre;
 * sin `sala` = aún en preparación (no existe todavía, no se debe simular que funciona).
 * `area: "transversal"` = actividad que cruza las cuatro áreas.
 */
export type Actividad = {
  id: string;
  nombre: string;
  area: AreaId | "transversal";
  tema: string;
  descripcion: string;
  grupos: Edad[];
  portada: EmocionId[];
  sala?: SalaTab;
};

export const actividades: Actividad[] = [
  // Área 1 · Conocerme y valorarme
  { id: "conocernos", sala: "conocernos", nombre: "Cartas para conocernos", area: "conocerme", tema: "Intereses, gustos y valores", descripcion: "Preguntas por categorías para fortalecer el vínculo, una carta a la vez.", grupos: ambos, portada: ["alegria", "sorpresa"] },
  { id: "pizarra", sala: "pizarra", nombre: "Pizarra digital", area: "conocerme", tema: "Identidad y autoconocimiento", descripcion: "Dibuja, escribe y crea formas libremente.", grupos: ambos, portada: ["alegria"] },
  { id: "fortalezas", nombre: "Mis fortalezas", area: "conocerme", tema: "Fortalezas y recursos personales", descripcion: "Reconocer cualidades y recursos propios.", grupos: ambos, portada: ["calma"] },
  { id: "como-me-hablo", nombre: "Cómo me hablo", area: "conocerme", tema: "Autoestima y autoconcepto", descripcion: "Explorar el diálogo interno y la forma de tratarse a uno mismo.", grupos: ambos, portada: ["tristeza"] },

  // Área 2 · Comprender lo que me pasa
  { id: "tarjetas", sala: "tarjetas", nombre: "Tarjetas de emociones", area: "comprender", tema: "Emociones y reconocimiento emocional", descripcion: "Nueve emociones ilustradas con su significado y preguntas para explorar.", grupos: ambos, portada: ["alegria", "tristeza", "enojo"] },
  { id: "ruleta", sala: "ruleta", nombre: "Ruleta de emociones", area: "comprender", tema: "Emociones y reconocimiento emocional", descripcion: "Gira la ruleta y conversa sobre la emoción que salga.", grupos: ambos, portada: ["sorpresa", "verguenza", "calma"] },
  { id: "memoria", sala: "memoria", nombre: "Memoria de emociones", area: "comprender", tema: "Emociones y reconocimiento emocional", descripcion: "Encuentra los pares y nombra cada emoción.", grupos: ["ninos"], portada: ["calma", "miedo"] },
  { id: "mapa", sala: "mapa", nombre: "Mapa corporal de emociones", area: "comprender", tema: "Pensamientos y sensaciones corporales", descripcion: "Marca en la figura dónde sientes una emoción y qué tan intensa es.", grupos: ambos, portada: ["ansiedad", "frustracion"] },
  { id: "termometro", nombre: "Termómetro emocional", area: "comprender", tema: "Emociones y reconocimiento emocional", descripcion: "Escala visual para explorar la intensidad de lo que se siente y lo que se necesita.", grupos: ambos, portada: ["enojo", "calma"] },
  { id: "dale-vida", nombre: "Dale vida a tus emociones", area: "comprender", tema: "Emociones y reconocimiento emocional", descripcion: "Crear personajes que representen las propias emociones.", grupos: ["ninos"], portada: ["alegria", "miedo"] },
  { id: "mapa-emociones", nombre: "Mapa de emociones", area: "comprender", tema: "Emociones y reconocimiento emocional", descripcion: "Gráfico de dos dimensiones (agradable o desagradable, activación alta o baja) para ubicar emociones y matices.", grupos: ["adolescentes"], portada: ["sorpresa", "tristeza"] },
  { id: "rueda", nombre: "Rueda de emociones", area: "comprender", tema: "Emociones y reconocimiento emocional", descripcion: "Modelo de ocho emociones básicas y sus combinaciones para explorar.", grupos: ["adolescentes"], portada: ["alegria", "miedo", "enojo"] },
  { id: "lo-que-me-pasa", nombre: "Mapa de lo que me pasa", area: "comprender", tema: "Situaciones, pensamientos, emociones y conductas", descripcion: "Explorar una situación: qué pasó, qué pensé, qué sentí, qué hice y qué necesitaba.", grupos: ["adolescentes"], portada: ["frustracion", "ansiedad"] },
  { id: "diario", nombre: "Diario emocional", area: "comprender", tema: "Situaciones, pensamientos, emociones y conductas", descripcion: "Registrar una experiencia emocional con texto o dibujo.", grupos: ambos, portada: ["calma", "tristeza"] },

  // Área 3 · Regularme y afrontar
  { id: "semaforo", sala: "semaforo", nombre: "Semáforo de las emociones", area: "regularme", tema: "Regulación emocional", descripcion: "Paro, pienso y actúo, con situaciones cotidianas para practicar.", grupos: ambos, portada: ["enojo", "calma"] },
  { id: "caja-herramientas", nombre: "Mi caja de herramientas", area: "regularme", tema: "Estrategias de afrontamiento", descripcion: "Reunir los recursos propios para afrontar situaciones difíciles.", grupos: ambos, portada: ["frustracion"] },
  { id: "globo", nombre: "Respiración del globo", area: "regularme", tema: "Respiración y relajación", descripcion: "Respiración guiada con un globo que crece y se achica.", grupos: ambos, portada: ["calma"] },
  { id: "mariposa", nombre: "Abrazo de mariposa", area: "regularme", tema: "Respiración y relajación", descripcion: "Ejercicio guiado paso a paso para calmarse.", grupos: ambos, portada: ["calma", "alegria"] },
  { id: "lugar-seguro", nombre: "Lugar seguro", area: "regularme", tema: "Regulación emocional", descripcion: "Visualización guiada de un lugar donde sentirse tranquilo.", grupos: ambos, portada: ["calma"] },
  { id: "escaneo", nombre: "Escaneo corporal", area: "regularme", tema: "Respiración y relajación", descripcion: "Guía breve para prestar atención a las distintas partes del cuerpo.", grupos: ambos, portada: ["calma", "ansiedad"] },

  // Área 4 · Conectar con otros
  { id: "mundo-social", nombre: "Mi mundo social", area: "conectar", tema: "Amistades y relaciones sociales", descripcion: "Construir libremente un pequeño mundo con personas, lugares y objetos.", grupos: ambos, portada: ["alegria", "sorpresa"] },
  { id: "red", nombre: "Mi red de apoyo", area: "conectar", tema: "Redes de apoyo", descripcion: "Identificar personas y lugares que ayudan.", grupos: ambos, portada: ["alegria", "calma"] },
  { id: "en-tu-lugar", nombre: "Poniéndome en tu lugar", area: "conectar", tema: "Empatía y habilidades sociales", descripcion: "Explorar la perspectiva de otras personas.", grupos: ambos, portada: ["sorpresa", "verguenza"] },

  // Transversal
  { id: "camino", nombre: "El camino de los descubrimientos", area: "transversal", tema: "Las cuatro áreas", descripcion: "Juego de mesa digital con dado, fichas y tarjetas para conversar y explorar, sin competir.", grupos: ambos, portada: ["alegria", "sorpresa", "calma"] },
];

export const etiquetaGrupos = (g: Edad[]) =>
  g.length === 2 ? "Niños y adolescentes" : g[0] === "ninos" ? "Niños · 6 a 11" : "Adolescentes · 12 a 18";
