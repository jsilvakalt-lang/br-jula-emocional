// Contenido de las actividades emocionales. Definiciones orientativas: cada persona puede vivir las emociones de forma distinta.
export type EmocionId = "alegria" | "tristeza" | "enojo" | "calma" | "miedo" | "sorpresa" | "verguenza" | "frustracion" | "ansiedad";
export type Edad = "ninos" | "adolescentes";

export const edades: { id: Edad; label: string }[] = [
  { id: "ninos", label: "Niños · 6 a 11" },
  { id: "adolescentes", label: "Adolescentes · 12 a 18" },
];

export type Emocion = { id: EmocionId; nombre: string; definicion: string; mensajeNinos: string; fondo: string; tinta: string };

export const emociones: Emocion[] = [
  { id: "alegria", nombre: "Alegría", fondo: "bg-emo-alegria", tinta: "--ink-5", definicion: "Es una emoción que sentimos cuando algo nos gusta, nos hace felices o disfrutamos de un momento.", mensajeNinos: "¡Hola! Soy la Alegría. A veces aparezco cuando juegas, cuando pasa algo que te gusta o cuando estás con alguien que quieres. Puedo hacer que te den ganas de sonreír y de moverte." },
  { id: "tristeza", nombre: "Tristeza", fondo: "bg-emo-tristeza", tinta: "--ink-9", definicion: "Es una emoción que puede aparecer cuando perdemos algo, algo no sale como esperábamos o nos sentimos solos.", mensajeNinos: "Hola, soy la Tristeza. A veces aparezco cuando extrañas algo o a alguien, cuando algo no salió como esperabas o cuando te sientes solo. Puedo hacer que te sientas pesadito por dentro." },
  { id: "enojo", nombre: "Enojo", fondo: "bg-emo-enojo", tinta: "--ink-3", definicion: "Es una emoción que aparece cuando algo nos molesta, nos parece injusto o sentimos que alguien ha pasado a llevarnos.", mensajeNinos: "Soy el Enojo. A veces llego cuando algo te parece injusto o cuando alguien te molesta o te pasa a llevar. Puedo ser muy fuerte y hacer que sientas calor en el cuerpo." },
  { id: "calma", nombre: "Calma", fondo: "bg-emo-calma", tinta: "--ink-6", definicion: "Es una sensación de tranquilidad en la que nuestro cuerpo y nuestra mente se sienten más relajados.", mensajeNinos: "Soy la Calma. Llego cuando todo se siente tranquilito: tu cuerpo está suelto, tu respiración es lenta y tu cabeza descansa. Me gusta quedarme un ratito contigo." },
  { id: "miedo", nombre: "Miedo", fondo: "bg-emo-miedo", tinta: "--ink-10", definicion: "Es una emoción que aparece cuando sentimos que algo puede ser peligroso o nos genera inseguridad.", mensajeNinos: "Soy el Miedo. A veces aparezco cuando algo parece peligroso o cuando no te sientes seguro. Puedo hacer que tu corazón vaya muy rápido, porque quiero cuidarte." },
  { id: "sorpresa", nombre: "Sorpresa", fondo: "bg-emo-sorpresa", tinta: "--ink-4", definicion: "Es lo que sentimos cuando ocurre algo inesperado, que no imaginábamos que iba a pasar.", mensajeNinos: "Soy la Sorpresa. Llego de repente cuando pasa algo que no esperabas. A veces soy lindita, como un regalo, y a veces te asusto un poquito." },
  { id: "verguenza", nombre: "Vergüenza", fondo: "bg-emo-verguenza", tinta: "--ink-11", definicion: "Es una emoción que podemos sentir cuando nos preocupa lo que otras personas piensen de nosotros o cuando nos sentimos expuestos.", mensajeNinos: "Soy la Vergüenza. A veces aparezco cuando sientes que todos te miran o cuando te preocupa lo que piensen de ti. Puedo hacer que quieras esconderte, como una tortuga." },
  { id: "frustracion", nombre: "Frustración", fondo: "bg-emo-frustracion", tinta: "--ink-2", definicion: "Es lo que sentimos cuando algo no resulta como queremos, cuando algo nos cuesta o cuando no conseguimos lo que esperábamos.", mensajeNinos: "Soy la Frustración. Llego cuando algo no sale como querías, cuando algo cuesta mucho o no lo logras. Puedo hacer que sientas que todo se enreda, como un ovillo." },
  { id: "ansiedad", nombre: "Ansiedad", fondo: "bg-emo-ansiedad", tinta: "--ink-8", definicion: "Es una sensación de preocupación, inquietud o nerviosismo que puede aparecer cuando pensamos en algo que podría pasar o no sabemos qué esperar.", mensajeNinos: "Soy la Ansiedad. A veces aparezco cuando piensas en algo que podría pasar y no sabes qué va a pasar. Puedo hacer que sientas mariposas o inquietud en el cuerpo." },
];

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
