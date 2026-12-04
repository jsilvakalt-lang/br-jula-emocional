import { useState } from "react";
import { Card, btnGhost } from "@/components/app/ui";
import { EmotionFace } from "@/components/app/EmotionFace";
import { emociones, nivelIntensidad, type Edad, type EmocionId, type Intensidad } from "@/lib/emociones";

const tintes: Record<Intensidad, string> = { baja: "bg-sage-soft", moderada: "bg-sand", alta: "bg-clay-soft" };
const nombres: Record<Intensidad, string> = { baja: "baja", moderada: "moderada", alta: "alta" };
const necesita: Record<Intensidad, string[]> = {
  baja: ["Seguir así", "Contar un poco más", "Nada por ahora"],
  moderada: ["Respirar un poco", "Mover el cuerpo", "Hablarlo con alguien", "Un descanso", "Cambiar de actividad"],
  alta: ["Detenerme", "Pedir ayuda", "Salir un momento", "Respirar lento", "Dibujar o escribir"],
};

/** Escala 1 a 10: 1–3 baja, 4–6 moderada, 7–10 alta. */
export function Termometro({ edad }: { edad: Edad }) {
  const [emocion, setEmocion] = useState<EmocionId | null>(null);
  const [valor, setValor] = useState(3);
  const [pedidos, setPedidos] = useState<string[]>([]);
  const nivel = nivelIntensidad(valor);
  const sobrio = edad === "adolescentes";
  const toggle = (x: string) => setPedidos((p) => (p.includes(x) ? p.filter((y) => y !== x) : [...p, x]));
  const emocionElegida = emociones.find((e) => e.id === emocion);

  return (
    <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
      <Card className="flex flex-col items-center gap-3">
        <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">¿Qué tan fuerte?</p>
        <div className="flex flex-col-reverse gap-1 rounded-3xl border border-border bg-muted p-2">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              aria-label={`Nivel ${n}`}
              aria-pressed={n === valor}
              onClick={() => { setValor(n); setPedidos([]); }}
              className={`h-6 w-12 rounded-lg transition ${n <= valor ? tintes[nivelIntensidad(n)] : "bg-card opacity-60"} ${n === valor ? "ring-2 ring-primary" : "hover:opacity-90"}`}
            />
          ))}
        </div>
        <div className={`flex h-14 w-14 items-center justify-center rounded-full font-display text-xl ${tintes[nivel]}`}>{valor}</div>
        <p className="text-center text-sm text-muted-foreground">
          Se siente <b className="font-medium text-foreground">{nombres[nivel]}</b>
        </p>
      </Card>

      <div className="space-y-6">
        <Card>
          <h2 className="text-xl">¿Qué emoción estás midiendo?</h2>
          <p className="mt-1 text-sm text-muted-foreground">Elige una, o ninguna si todavía no sabes cómo llamarlo.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {emociones.map((e) => (
              <button
                key={e.id}
                onClick={() => setEmocion(emocion === e.id ? null : e.id)}
                className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm transition ${emocion === e.id ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`}
              >
                <span className={`rounded-full p-0.5 ${emocion === e.id ? "bg-card/25" : "bg-card"}`}><EmotionFace id={e.id} sobrio={sobrio} className="h-7 w-7" /></span>
                {e.nombre}
              </button>
            ))}
          </div>
          {emocionElegida && <p className="mt-4 rounded-xl bg-muted p-4 text-sm leading-relaxed">{emocionElegida.definicion}</p>}
        </Card>

        <Card>
          <h3 className="text-lg">¿Qué necesito ahora?</h3>
          <p className="mt-1 text-sm text-muted-foreground">Puedes elegir más de una.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {necesita[nivel].map((x) => (
              <button key={x} onClick={() => toggle(x)} className={`rounded-full px-4 py-2 text-sm transition ${pedidos.includes(x) ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`}>{x}</button>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-sand p-4">
            <p className="font-display text-lg leading-snug">
              {emocionElegida ? `${emocionElegida.nombre} está en ${nombres[nivel]} (${valor}/10).` : `Estoy en ${nombres[nivel]} (${valor}/10).`}
              {pedidos.length > 0 ? ` Me ayudaría: ${pedidos.join(", ").toLowerCase()}.` : " Aún no elijo qué necesito."}
            </p>
            <button
              onClick={() => { setEmocion(null); setValor(3); setPedidos([]); }}
              className={`${btnGhost} mt-3`}
            >
              Empezar de nuevo
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
