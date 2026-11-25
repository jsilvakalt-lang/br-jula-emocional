// Contenido de las actividades emocionales. Definiciones orientativas: cada persona puede vivir las emociones de forma distinta.
export type EmocionId = "alegria" | "tristeza" | "enojo" | "calma" | "miedo" | "sorpresa" | "verguenza" | "frustracion" | "ansiedad";
export type Edad = "infantil" | "mayores" | "adolescentes";

export const edades: { id: Edad; label: string }[] = [
  { id: "infantil", label: "Infantil" },
  { id: "mayores", label: "Niños mayores" },
  { id: "adolescentes", label: "Adolescentes" },
];

export type Emocion = { id: EmocionId; nombre: string; definicion: string; fondo: string; tinta: string };

export const emociones: Emocion[] = [
  { id: "alegria", nombre: "Alegría", fondo: "bg-emo-alegria", tinta: "--ink-5", definicion: "Es una emoción que sentimos cuando algo nos gusta, nos hace felices o disfrutamos de un momento." },
  { id: "tristeza", nombre: "Tristeza", fondo: "bg-emo-tristeza", tinta: "--ink-9", definicion: "Es una emoción que puede aparecer cuando perdemos algo, algo no sale como esperábamos o nos sentimos solos." },
  { id: "enojo", nombre: "Enojo", fondo: "bg-emo-enojo", tinta: "--ink-3", definicion: "Es una emoción que aparece cuando algo nos molesta, nos parece injusto o sentimos que alguien ha pasado a llevarnos." },
  { id: "calma", nombre: "Calma", fondo: "bg-emo-calma", tinta: "--ink-6", definicion: "Es una sensación de tranquilidad en la que nuestro cuerpo y nuestra mente se sienten más relajados." },
  { id: "miedo", nombre: "Miedo", fondo: "bg-emo-miedo", tinta: "--ink-10", definicion: "Es una emoción que aparece cuando sentimos que algo puede ser peligroso o nos genera inseguridad." },
  { id: "sorpresa", nombre: "Sorpresa", fondo: "bg-emo-sorpresa", tinta: "--ink-4", definicion: "Es lo que sentimos cuando ocurre algo inesperado, que no imaginábamos que iba a pasar." },
  { id: "verguenza", nombre: "Vergüenza", fondo: "bg-emo-verguenza", tinta: "--ink-11", definicion: "Es una emoción que podemos sentir cuando nos preocupa lo que otras personas piensen de nosotros o cuando nos sentimos expuestos." },
  { id: "frustracion", nombre: "Frustración", fondo: "bg-emo-frustracion", tinta: "--ink-2", definicion: "Es lo que sentimos cuando algo no resulta como queremos, cuando algo nos cuesta o cuando no conseguimos lo que esperábamos." },
  { id: "ansiedad", nombre: "Ansiedad", fondo: "bg-emo-ansiedad", tinta: "--ink-8", definicion: "Es una sensación de preocupación, inquietud o nerviosismo que puede aparecer cuando pensamos en algo que podría pasar o no sabemos qué esperar." },
];

export const preguntasExplorar: Record<Edad, string[]> = {
  infantil: ["¿Cuándo te has sentido así?", "¿Qué cosas hacen que aparezca?", "¿En qué parte del cuerpo la sientes?", "¿Qué haces cuando te sientes así?", "¿Qué te ayuda cuando aparece?"],
  mayores: ["¿Cuándo has sentido esta emoción?", "¿Qué cosas hacen que aparezca?", "¿Cómo se siente en tu cuerpo?", "¿Qué haces cuando te sientes así?", "¿Qué te ayuda cuando aparece?"],
  adolescentes: ["¿En qué situaciones recientes has sentido esta emoción?", "¿Qué suele hacer que aparezca?", "¿Cómo la notas en tu cuerpo?", "¿Qué sueles hacer cuando te sientes así?", "¿Qué te ayuda, o qué te gustaría que te ayudara, cuando aparece?"],
};

export const preguntaRuleta: Record<Edad, (nombre: string) => string> = {
  infantil: (n) => `¿Te acuerdas de un día en que sentiste ${n.toLowerCase()}?`,
  mayores: (n) => `Cuenta una vez en que sentiste ${n.toLowerCase()}. ¿Qué pasó?`,
  adolescentes: (n) => `¿Qué situación reciente asocias con la ${n.toLowerCase()} y cómo reaccionaste?`,
};

export type Intensidad = "baja" | "moderada" | "alta";
export function nivelIntensidad(valor: number): Intensidad {
  if (valor <= 3) return "baja";
  if (valor <= 6) return "moderada";
  return "alta";
}
