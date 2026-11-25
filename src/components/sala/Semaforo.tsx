import { useState } from "react";
import { Card, btnGhost } from "@/components/app/ui";
import type { Edad } from "@/lib/emociones";

type Luz = "rojo" | "amarillo" | "verde";
const luces: { id: Luz; titulo: string; color: string; explicacion: string; preguntas: string[]; estrategias: string[] }[] = [
  { id: "rojo", titulo: "Rojo · Paro", color: "bg-semaforo-rojo", explicacion: "Cuando siento una emoción muy intensa, me detengo antes de actuar. Puedo respirar, alejarme un momento y reconocer qué está pasando.", preguntas: ["¿Qué estoy sintiendo?", "¿Qué pasó?", "¿Necesito detenerme un momento?"], estrategias: ["Respirar lentamente", "Contar hasta diez", "Tomar distancia de la situación", "Quedarse en silencio unos momentos"] },
  { id: "amarillo", titulo: "Amarillo · Pienso", color: "bg-semaforo-amarillo", explicacion: "Me doy un momento para identificar qué estoy sintiendo, qué ocurrió, qué necesito y qué opciones tengo para responder.", preguntas: ["¿Qué estoy sintiendo?", "¿Qué necesito?", "¿Qué podría hacer?", "¿Qué podría pasar si elijo cada opción?"], estrategias: ["Pensar en distintas soluciones", "Pedir ayuda", "Buscar alternativas", "Imaginar cómo se sentiría la otra persona"] },
  { id: "verde", titulo: "Verde · Actúo", color: "bg-semaforo-verde", explicacion: "Elijo cómo actuar de una manera que me ayude a resolver la situación sin hacerme daño ni dañar a otras personas.", preguntas: ["¿Qué opción voy a elegir?", "¿Cómo puedo expresarme?", "¿Qué puedo hacer para resolverlo?"], estrategias: ["Conversar", "Expresar lo que necesito", "Buscar una solución", "Pedir ayuda si la necesito"] },
];
const situaciones: Record<Edad, string[]> = {
  infantil: ["Un compañero rompe mi dibujo sin querer.", "Pierdo en un juego que me gustaba mucho.", "Mi hermano no me presta su juguete."],
  mayores: ["No me eligen para el equipo en educación física.", "Un amigo cuenta algo mío que le pedí guardar.", "Me sale mal una prueba para la que estudié."],
  adolescentes: ["Veo que mis amigos hicieron un plan sin invitarme.", "Recibo un comentario incómodo en redes sociales.", "Discuto con mi familia por el uso del celular."],
};

export function Semaforo({ edad }: { edad: Edad }) {
  const [luz, setLuz] = useState<Luz>("rojo");
  const [sit, setSit] = useState<string | null>(null);
  const [plan, setPlan] = useState<Partial<Record<Luz, string>>>({});
  const actual = luces.find((l) => l.id === luz)!;
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-[auto_1fr]">
        <div className="mx-auto flex w-32 flex-row gap-3 rounded-[2.5rem] bg-foreground p-4 shadow-soft md:w-auto md:flex-col">
          {luces.map((l) => (
            <button key={l.id} aria-label={l.titulo} onClick={() => setLuz(l.id)} className={`h-20 w-20 rounded-full transition md:h-24 md:w-24 ${l.color} ${luz === l.id ? "scale-105 opacity-100 ring-4 ring-card" : "opacity-35 hover:opacity-60"}`} />
          ))}
        </div>
        <Card key={luz} className="animate-in fade-in">
          <div className="flex items-center gap-3"><span className={`h-4 w-4 rounded-full ${actual.color}`} /><h2 className="text-2xl">{actual.titulo}</h2></div>
          <p className="mt-3 text-lg leading-relaxed">{actual.explicacion}</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div><h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Preguntas</h3><ul className="mt-2 space-y-2">{actual.preguntas.map((p) => <li key={p} className="rounded-xl bg-muted px-3 py-2">{p}</li>)}</ul></div>
            <div><h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Estrategias</h3><ul className="mt-2 space-y-2">{actual.estrategias.map((p) => <li key={p} className="rounded-xl bg-sage-soft px-3 py-2">{p}</li>)}</ul></div>
          </div>
        </Card>
      </div>
      <Card>
        <h3 className="text-xl">Practiquemos</h3>
        <p className="mt-1 text-sm text-muted-foreground">Elige una situación y decide qué harías en cada color.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {situaciones[edad].map((s) => <button key={s} onClick={() => { setSit(s); setPlan({}); }} className={`rounded-xl px-4 py-3 text-left text-sm transition ${sit === s ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`}>{s}</button>)}
        </div>
        {sit && (
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {luces.map((l) => (
              <div key={l.id} className="rounded-2xl border border-border p-4">
                <div className="flex items-center gap-2"><span className={`h-3 w-3 rounded-full ${l.color}`} /><b className="font-medium">{l.titulo}</b></div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {l.estrategias.map((e) => <button key={e} onClick={() => setPlan({ ...plan, [l.id]: e })} className={`rounded-full px-3 py-1.5 text-xs transition ${plan[l.id] === e ? `${l.color} font-medium` : "bg-muted hover:bg-secondary"}`}>{e}</button>)}
                </div>
              </div>
            ))}
          </div>
        )}
        {sit && plan.rojo && plan.amarillo && plan.verde && (
          <div className="mt-5 animate-in fade-in rounded-2xl bg-sand p-4">
            <p className="font-display text-lg">Mi plan: primero, {plan.rojo.toLowerCase()}. Luego, {plan.amarillo.toLowerCase()}. Y al final, {plan.verde.toLowerCase()}.</p>
            <button onClick={() => setPlan({})} className={`${btnGhost} mt-3`}>Probar otro plan</button>
          </div>
        )}
      </Card>
    </div>
  );
}
