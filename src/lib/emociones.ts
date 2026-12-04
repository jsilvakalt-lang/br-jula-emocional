// Contenido de las actividades emocionales. Definiciones orientativas: cada persona puede vivir las emociones de forma distinta.
export type EmocionId = "alegria" | "tristeza" | "enojo" | "calma" | "miedo" | "sorpresa" | "verguenza" | "frustracion" | "ansiedad";
export type Edad = "ninos" | "adolescentes";

export const edades: { id: Edad; label: string }[] = [
  { id: "ninos", label: "Niños · 6 a 11" },
  { id: "adolescentes", label: "Adolescentes · 12 a 18" },
];

export type Emocion = { id: EmocionId; nombre: string; definicion: string; mensaje: string; fondo: string; tinta: string };

export const emociones: Emocion[] = [
  { id: "alegria", nombre: "Alegría", fondo: "bg-emo-alegria", tinta: "--ink-5", definicion: "Es una emoción que sentimos cuando algo nos gusta, nos hace felices o disfrutamos de un momento.", mensaje: "A veces llego cuando algo te gusta mucho, cuando ríes o cuando algo te sale bien. Cuando estoy, me gusta que lo cuentes." },
  { id: "tristeza", nombre: "Tristeza", fondo: "bg-emo-tristeza", tinta: "--ink-9", definicion: "Es una emoción que puede aparecer cuando perdemos algo, algo no sale como esperábamos o nos sentimos solos.", mensaje: "Aparezco cuando extrañas algo, cuando te sientes solo o cuando algo importante no resultó como esperabas. No vengo a molestar: a veces solo necesito un rato de compañía." },
  { id: "enojo", nombre: "Enojo", fondo: "bg-emo-enojo", tinta: "--ink-3", definicion: "Es una emoción que aparece cuando algo nos molesta, nos parece injusto o sentimos que alguien ha pasado a llevarnos.", mensaje: "Llego cuando algo te molesta, cuando sientes que algo es injusto o cuando alguien pasó a llevar lo tuyo. Vengo a avisarte que algo te importa y necesita un límite." },
  { id: "calma", nombre: "Calma", fondo: "bg-emo-calma", tinta: "--ink-6", definicion: "Es una sensación de tranquilidad en la que nuestro cuerpo y nuestra mente se sienten más relajados.", mensaje: "Vengo despacio y me quedo cuando tu cuerpo y tu mente se sienten más sueltos. Me gusta aparecer cuando respiras hondo o descansas." },
  { id: "miedo", nombre: "Miedo", fondo: "bg-emo-miedo", tinta: "--ink-10", definicion: "Es una emoción que aparece cuando sentimos que algo puede ser peligroso o nos genera inseguridad.", mensaje: "Aparezco cuando algo te parece peligroso o no sabes qué va a pasar. No vengo a que evites todo: vengo a que miremos juntos con más cuidado." },
  { id: "sorpresa", nombre: "Sorpresa", fondo: "bg-emo-sorpresa", tinta: "--ink-4", definicion: "Es lo que sentimos cuando ocurre algo inesperado, que no imaginábamos que iba a pasar.", mensaje: "Llego de golpe, cuando algo no te lo esperabas. Me da lo mismo si es bueno o malo: solo aviso que algo nuevo está pasando." },
  { id: "verguenza", nombre: "Vergüenza", fondo: "bg-emo-verguenza", tinta: "--ink-11", definicion: "Es una emoción que podemos sentir cuando nos preocupa lo que otras personas piensen de nosotros o cuando nos sentimos expuestos.", mensaje: "Me asomo cuando te preocupa lo que otros piensan de ti o cuando sientes que te están mirando. Sé que incomodo, por eso me gusta que se pueda hablar de mí." },
  { id: "frustracion", nombre: "Frustración", fondo: "bg-emo-frustracion", tinta: "--ink-2", definicion: "Es lo que sentimos cuando algo no resulta como queremos, cuando algo nos cuesta o cuando no conseguimos lo que esperábamos.", mensaje: "Aparezco cuando algo no sale como querías o cuando te cuesta más de lo que pensabas. No significa que no puedas: significa que quieres y todavía no se puede." },
  { id: "ansiedad", nombre: "Ansiedad", fondo: "bg-emo-ansiedad", tinta: "--ink-8", definicion: "Es una sensación de preocupación, inquietud o nerviosismo que puede aparecer cuando pensamos en algo que podría pasar o no sabemos qué esperar.", mensaje: "Llego cuando piensas en lo que podría pasar o cuando no sabes qué esperar. Me gusta avisar, pero a veces aviso de más: podemos mirar juntos si es verdad." },
];

/** Colores que el paciente puede asignar libremente a cada emoción. */
export const paleta: { token: string; nombre: string }[] = [
  { token: "--ink-3", nombre: "Rojo tierra" },
  { token: "--ink-4", nombre: "Naranja" },
  { token: "--ink-5", nombre: "Amarillo" },
  { token: "--ink-6", nombre: "Verde salvia" },
  { token: "--ink-7", nombre: "Verde bosque" },
  { token: "--ink-8", nombre: "Azul" },
  { token: "--ink-9", nombre: "Índigo" },
  { token: "--ink-10", nombre: "Violeta" },
  { token: "--ink-11", nombre: "Rosa" },
  { token: "--ink-2", nombre: "Marrón" },
  { token: "--ink-1", nombre: "Café" },
];

/** Color con el que parte cada emoción, hasta que el paciente elige otro. */
export const colorPorDefecto = Object.fromEntries(emociones.map((e) => [e.id, e.tinta])) as Record<EmocionId, string>;

export const preguntasExplorar: Record<Edad, string[]> = {
  ninos: ["¿Cuándo has sentido esta emoción?", "¿Qué cosas hacen que aparezca?", "¿Cómo se siente en tu cuerpo?", "¿Qué haces cuando te sientes así?", "¿Qué te ayuda cuando aparece?"],
  adolescentes: ["¿En qué situaciones recientes has sentido esta emoción?", "¿Qué suele hacer que aparezca?", "¿Cómo la notas en tu cuerpo?", "¿Qué sueles hacer cuando te sientes así?", "¿Qué te ayuda, o qué te gustaría que te ayudara, cuando aparece?"],
};

export const preguntaRuleta: Record<Edad, (nombre: string) => string> = {
  ninos: (n) => `Cuenta una vez en que sentiste ${n.toLowerCase()}. ¿Qué pasó?`,
  adolescentes: (n) => `¿Qué situación reciente asocias con la ${n.toLowerCase()} y cómo reaccionaste?`,
};

export type Intensidad = "baja" | "moderada" | "alta";
export function nivelIntensidad(valor: number): Intensidad {
  if (valor <= 3) return "baja";
  if (valor <= 6) return "moderada";
  return "alta";
}
