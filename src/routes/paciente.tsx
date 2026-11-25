import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Clock } from "lucide-react";
import { Card, Pill, PrototypeNotice, btn, btnGhost } from "@/components/app/ui";
import { recursos } from "@/lib/mock";

export const Route = createFileRoute("/paciente")({
  head: () => ({ meta: [
    { title: "Mi espacio · Raíz" },
    { name: "description", content: "Tus actividades y ejercicios en un solo lugar." },
    { property: "og:title", content: "Mi espacio · Raíz" },
    { property: "og:description", content: "Tus actividades y ejercicios en un solo lugar." },
  ] }),
  component: Paciente,
});

const pendientes = [recursos[0]!, recursos[1]!, recursos[3]!];
const anteriores = [{ ...recursos[4]!, fecha: "18 nov" }, { ...recursos[2]!, fecha: "11 nov" }];

function Paciente() {
  const [tab, setTab] = useState<"hoy" | "antes">("hoy");
  const [abierta, setAbierta] = useState<string | null>(null);
  const [nivel, setNivel] = useState(5);
  const [hechas, setHechas] = useState<string[]>([]);
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <div className="flex items-center justify-between">
        <Link to="/" className="font-display text-2xl">Raíz</Link>
        <Link to="/sala" className={btnGhost}>Ir a la sala</Link>
      </div>
      <h1 className="mt-10 text-4xl">Hola, Tomás 👋</h1>
      <p className="mt-2 text-muted-foreground">Tienes {pendientes.length - hechas.length} actividades para esta semana.</p>
      <div className="mt-8 inline-flex rounded-full bg-muted p-1">
        {(["hoy", "antes"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-full px-5 py-2 text-sm transition ${tab === t ? "bg-card font-medium shadow-soft" : "text-muted-foreground"}`}>{t === "hoy" ? "Por hacer" : "Anteriores"}</button>
        ))}
      </div>
      <div className="mt-6 space-y-4">
        {tab === "hoy" && pendientes.map((r) => (
          <Card key={r.id}>
            <div className="flex items-start justify-between gap-4">
              <div><Pill className="bg-sage-soft">{r.tipo}</Pill><h2 className="mt-3 text-xl">{r.titulo}</h2><p className="mt-1 text-sm text-muted-foreground">{r.descripcion}</p></div>
              {hechas.includes(r.id) ? <Check className="h-6 w-6 text-primary" /> : <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-4 w-4" />{r.minutos} min</span>}
            </div>
            {abierta === r.id ? (
              <div className="mt-5 rounded-2xl bg-muted p-5">
                <p className="text-sm font-medium">¿Con qué intensidad sentiste tu emoción principal hoy?</p>
                <input type="range" min={1} max={10} value={nivel} onChange={(e) => setNivel(+e.target.value)} className="mt-4 w-full accent-primary" />
                <p className="mt-1 text-center font-display text-3xl">{nivel}</p>
                <textarea placeholder="Si quieres, escribe algo sobre eso..." className="mt-4 w-full rounded-xl border border-input bg-card p-3 text-sm" rows={3} />
                <button onClick={() => { setHechas([...hechas, r.id]); setAbierta(null); }} className={`${btn} mt-4`}>Terminar</button>
              </div>
            ) : !hechas.includes(r.id) && <button onClick={() => setAbierta(r.id)} className={`${btn} mt-5`}>Comenzar</button>}
          </Card>
        ))}
        {tab === "antes" && anteriores.map((r) => (
          <Card key={r.id} className="flex items-center justify-between">
            <div><p className="font-medium">{r.titulo}</p><p className="text-sm text-muted-foreground">Realizada el {r.fecha}</p></div>
            <Check className="h-5 w-5 text-primary" />
          </Card>
        ))}
      </div>
      <div className="mt-10"><PrototypeNotice text="Perfil de ejemplo. Las respuestas no se guardan en este prototipo." /></div>
    </main>
  );
}
