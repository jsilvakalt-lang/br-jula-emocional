import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, btnGhost } from "@/components/app/ui";
import { EmotionFace } from "@/components/app/EmotionFace";
import { emociones, type Edad, type EmocionId } from "@/lib/emociones";

type Etapa = { id: string; titulo: string; pregunta: string; ayudas: string[] };
const etapas: Etapa[] = [
  { id: "situacion", titulo: "Situación", pregunta: "¿Qué pasó?", ayudas: ["¿Dónde estabas?", "¿Con quién?", "¿Qué había pasado antes?"] },
  { id: "pensamiento", titulo: "Pensamiento", pregunta: "¿Qué pasó por tu cabeza?", ayudas: ["¿Qué dijiste para tus adentros?", "¿Qué imaginaste que podía pasar?"] },
  { id: "emocion", titulo: "Emoción", pregunta: "¿Qué sentiste?", ayudas: ["Puede haber más de una.", "¿Cuál estuvo más fuerte?"] },
  { id: "cuerpo", titulo: "Cuerpo", pregunta: "¿Qué notaste físicamente?", ayudas: ["¿En qué parte del cuerpo?", "¿Cómo se sintió ahí?"] },
  { id: "accion", titulo: "Acción", pregunta: "¿Qué hiciste?", ayudas: ["¿Qué hiciste primero?", "¿Alcanzó para lo que necesitabas?"] },
  { id: "necesidad", titulo: "Necesidad", pregunta: "¿Qué necesitabas en ese momento?", ayudas: ["¿Se lo pediste a alguien?", "¿Qué te habría ayudado un poco más?"] },
];
const sensaciones = ["calor", "frío", "presión", "peso", "movimiento", "aceleración", "cosquilleo", "adormecimiento", "otra sensación"];

/** Exploración progresiva de una experiencia: situación, pensamiento, emoción, cuerpo, acción y necesidad. */
export function LoQuePasa({ edad }: { edad: Edad }) {
  const [i, setI] = useState(0);
  const [resp, setResp] = useState<Record<string, string>>({});
  const [ems, setEms] = useState<EmocionId[]>([]);
  const [sens, setSens] = useState<string[]>([]);
  const sobrio = edad === "adolescentes";
  const e = etapas[i] ?? etapas[0]!;
  const alterna = <T,>(l: T[], v: T) => (l.includes(v) ? l.filter((x) => x !== v) : [...l, v]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <Card>
        <div className="flex items-center justify-between">
          <p className="text-sm uppercase tracking-wide text-muted-foreground">{e.titulo}</p>
          <div className="flex gap-1.5">{etapas.map((x, k) => <span key={x.id} className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-primary" : "w-2 bg-border"}`} />)}</div>
        </div>
        <h2 key={e.id} className="mt-3 animate-in fade-in font-display text-2xl sm:text-3xl">{e.pregunta}</h2>
        <p className="mt-2 text-sm text-muted-foreground">No hay respuesta correcta. Escribe lo que te salga.</p>

        {e.id === "emocion" ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {emociones.map((x) => (
              <button key={x.id} onClick={() => setEms((l) => alterna(l, x.id))} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition ${ems.includes(x.id) ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`}>
                <span className={`rounded-full p-0.5 ${ems.includes(x.id) ? "bg-card/25" : "bg-card"}`}><EmotionFace id={x.id} sobrio={sobrio} className="h-6 w-6" /></span>{x.nombre}
              </button>
            ))}
          </div>
        ) : e.id === "cuerpo" ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {sensaciones.map((s) => (
              <button key={s} onClick={() => setSens((l) => alterna(l, s))} className={`rounded-full px-3 py-1.5 text-sm transition ${sens.includes(s) ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`}>{s}</button>
            ))}
          </div>
        ) : (
          <textarea
            value={resp[e.id] ?? ""}
            onChange={(ev) => setResp((r) => ({ ...r, [e.id]: ev.target.value }))}
            rows={sobrio ? 6 : 4}
            placeholder="Escribe aquí…"
            className="mt-4 w-full resize-none rounded-xl border border-border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          <button onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} className={`${btnGhost} px-3 disabled:opacity-40`}><ChevronLeft className="h-4 w-4" />Atrás</button>
          <button onClick={() => setI((v) => Math.min(etapas.length - 1, v + 1))} disabled={i === etapas.length - 1} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-40">Siguiente<ChevronRight className="h-4 w-4" /></button>
        </div>
      </Card>

      <div className="space-y-6">
        <Card>
          <h3 className="text-lg">Preguntas que ayudan</h3>
          <ul className="mt-2 space-y-2">{e.ayudas.map((a) => <li key={a} className="rounded-xl bg-muted px-3 py-2 text-sm">{a}</li>)}</ul>
        </Card>
        <Card>
          <h3 className="text-lg">El mapa hasta ahora</h3>
          <ul className="mt-3 space-y-2">
            {etapas.map((x) => {
              const texto = x.id === "emocion" ? ems.map((id) => emociones.find((q) => q.id === id)?.nombre ?? id).join(", ") : x.id === "cuerpo" ? sens.join(", ") : (resp[x.id] ?? "");
              return (
                <li key={x.id} className={`rounded-xl px-3 py-2 text-sm ${texto.trim() ? "bg-sage-soft" : "bg-muted text-muted-foreground"}`}>
                  <b className="font-medium">{x.titulo}</b> · {texto.trim() || "sin completar"}
                </li>
              );
            })}
          </ul>
          {(Object.keys(resp).length > 0 || ems.length > 0 || sens.length > 0) && (
            <button onClick={() => { setResp({}); setEms([]); setSens([]); setI(0); }} className={`${btnGhost} mt-4`}>Empezar de nuevo</button>
          )}
        </Card>
      </div>
    </div>
  );
}
