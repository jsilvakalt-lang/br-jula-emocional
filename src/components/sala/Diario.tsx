import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Brush } from "lucide-react";
import { Card, btnGhost } from "@/components/app/ui";
import { EmotionFace } from "@/components/app/EmotionFace";
import { emociones, type Edad, type EmocionId } from "@/lib/emociones";

const sensaciones = ["calor", "frío", "presión", "peso", "movimiento", "aceleración", "cosquilleo", "adormecimiento", "otra sensación"];

/** Diario emocional: una experiencia, contada en seis partes. */
export function Diario({ edad }: { edad: Edad }) {
  const navigate = useNavigate({ from: "/sala" });
  const [r, setR] = useState({ ocurrio: "", pense: "", hice: "", necesito: "" });
  const [emocionesSentidas, setEmociones] = useState<EmocionId[]>([]);
  const [sensacionesSentidas, setSensaciones] = useState<string[]>([]);
  const sobrio = edad === "adolescentes";
  const set = (k: keyof typeof r) => (e: React.ChangeEvent<HTMLTextAreaElement>) => setR({ ...r, [k]: e.target.value });
  const alterna = <T,>(lista: T[], v: T) => (lista.includes(v) ? lista.filter((x) => x !== v) : [...lista, v]);
  const completo = r.ocurrio.trim() && (emocionesSentidas.length > 0 || r.pense.trim());

  return (
    <div className="space-y-6">
      <Card className="bg-sand">
        <h2 className="text-2xl">Hoy</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {sobrio ? "Escribe lo que quieras de un momento del día. No hay forma correcta de hacerlo." : "Cuenta un momento de hoy. Puedes escribir, o dibujarlo después en la pizarra."}
        </p>
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <h3 className="text-lg">¿Qué ocurrió?</h3>
          <textarea value={r.ocurrio} onChange={set("ocurrio")} rows={4} placeholder="Qué pasó, dónde, con quién…" className="mt-3 w-full resize-none rounded-xl border border-border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
        </Card>
        <Card>
          <h3 className="text-lg">¿Qué sentí?</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {emociones.map((e) => (
              <button key={e.id} onClick={() => setEmociones((l) => alterna(l, e.id))} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition ${emocionesSentidas.includes(e.id) ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`}>
                <span className={`rounded-full p-0.5 ${emocionesSentidas.includes(e.id) ? "bg-card/25" : "bg-card"}`}><EmotionFace id={e.id} sobrio={sobrio} className="h-6 w-6" /></span>{e.nombre}
              </button>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="text-lg">¿Qué pensé?</h3>
          <textarea value={r.pense} onChange={set("pense")} rows={3} placeholder="Lo que pasó por mi cabeza…" className="mt-3 w-full resize-none rounded-xl border border-border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
        </Card>
        <Card>
          <h3 className="text-lg">¿Qué noté en mi cuerpo?</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {sensaciones.map((s) => (
              <button key={s} onClick={() => setSensaciones((l) => alterna(l, s))} className={`rounded-full px-3 py-1.5 text-sm transition ${sensacionesSentidas.includes(s) ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`}>{s}</button>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="text-lg">¿Qué hice?</h3>
          <textarea value={r.hice} onChange={set("hice")} rows={3} placeholder="Lo que hice en ese momento…" className="mt-3 w-full resize-none rounded-xl border border-border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
        </Card>
        <Card>
          <h3 className="text-lg">¿Qué necesitaba?</h3>
          <textarea value={r.necesito} onChange={set("necesito")} rows={3} placeholder="A veces lo que falta es distinto de lo que se pidió…" className="mt-3 w-full resize-none rounded-xl border border-border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-ring" />
        </Card>
      </div>

      <Card>
        <h3 className="text-lg">Cómo quedó</h3>
        {completo ? (
          <p className="mt-2 font-display text-xl leading-relaxed">
            {r.ocurrio.trim() && `Pasó esto: ${r.ocurrio.trim()} `}
            {emocionesSentidas.length > 0 && `Y sentí ${emocionesSentidas.map((id) => emociones.find((e) => e.id === id)?.nombre ?? id).join(", ").toLowerCase()}. `}
            {sensacionesSentidas.length > 0 && `En el cuerpo noté ${sensacionesSentidas.join(", ")}. `}
            {r.pense.trim() && `Pensé: ${r.pense.trim()} `}
            {r.hice.trim() && `Hice: ${r.hice.trim().toLowerCase()}. `}
            {r.necesito.trim() && `Necesitaba: ${r.necesito.trim().toLowerCase()}.`}
          </p>
        ) : <p className="mt-2 text-sm text-muted-foreground">Escribe un poco y aquí se arma el resumen.</p>}
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => navigate({ search: (prev) => ({ ...prev, actividad: "pizarra" }) })} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90"><Brush className="h-4 w-4" />Dibujarlo en la pizarra</button>
          <button onClick={() => { setR({ ocurrio: "", pense: "", hice: "", necesito: "" }); setEmociones([]); setSensaciones([]); }} className={btnGhost}>Empezar de nuevo</button>
        </div>
      </Card>
    </div>
  );
}
