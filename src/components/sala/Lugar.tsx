import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Brush, ChevronLeft, ChevronRight, Moon, Sun } from "lucide-react";
import { Card, btnGhost } from "@/components/app/ui";

const recorrido = [
  "Cierra los ojos si quieres. Respira dos veces despacio.",
  "Imagina un lugar donde estás tranquilo o tranquila. Puede ser un lugar que conoces o uno inventado.",
  "Mira alrededor: ¿qué hay? ¿Colores, objetos, animales, agua?",
  "Escucha: ¿qué sonidos hay? ¿O está en silencio?",
  "Siente tu cuerpo: ¿estás de pie, sentado, acostado? ¿Qué temperatura hay?",
  "¿Hay alguien más aquí? ¿O estás solo o sola y aun así a gusto?",
  "Elige un nombre para este lugar. Cuando quieras, puedes volver aquí en tu mente.",
];

/** Visualización guiada de un lugar seguro, con opción de dibujarlo en la pizarra. */
export function Lugar() {
  const [i, setI] = useState(0);
  const [noche, setNoche] = useState(false);
  const [nombre, setNombre] = useState("");
  const [detalle, setDetalle] = useState("");
  const navigate = useNavigate({ from: "/sala" });

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <Card className="flex flex-col gap-5 p-0 overflow-hidden">
        <div className={`relative h-52 sm:h-64 ${noche ? "bg-emo-miedo" : "bg-emo-sorpresa"}`}>
          <svg viewBox="0 0 400 200" className="absolute inset-0 h-full w-full" role="img" aria-label={noche ? "Paisaje de noche con luna y estrellas" : "Paisaje de día con sol y colinas"}>
            {noche
              ? <><circle cx="320" cy="52" r="20" fill="var(--card)" /><path d="M312 44q10 8 0 16q14-2 14-14q-8 4-14-2z" fill="var(--sand)" /><g fill="var(--card)"><circle cx="60" cy="40" r="2.5" /><circle cx="120" cy="70" r="2" /><circle cx="200" cy="34" r="2.5" /><circle cx="250" cy="80" r="2" /><circle cx="30" cy="90" r="2" /></g></>
              : <circle cx="320" cy="52" r="22" fill="var(--emo-alegria)" />}
            <path d="M0 150q80-46 160-10q70 30 120 4q60-24 120 6v50H0z" fill="var(--sage-soft)" />
            <path d="M0 172q90-30 180-6q80 22 220-6v40H0z" fill="var(--sand)" />
            <g stroke="var(--foreground)" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" fill="none">
              <path d="M96 150v-26" />
              <circle cx="96" cy="112" r="16" fill="var(--emo-calma)" stroke="none" />
            </g>
          </svg>
          <button onClick={() => setNoche((v) => !v)} className="absolute right-3 top-3 rounded-full bg-card/80 p-2 text-sm transition hover:bg-card" aria-label={noche ? "Poner de día" : "Poner de noche"}>
            {noche ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
        <div className="p-6">
          <div className="flex items-center justify-between">
            <p className="text-sm uppercase tracking-wide text-muted-foreground">Paso {i + 1} de {recorrido.length}</p>
            <div className="flex gap-1.5">{recorrido.map((_, k) => <span key={k} className={`h-2 rounded-full transition-all ${k === i ? "w-6 bg-primary" : "w-2 bg-border"}`} />)}</div>
          </div>
          <p key={i} className="mt-3 min-h-16 animate-in fade-in font-display text-2xl leading-snug">{recorrido[i]}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} className={`${btnGhost} px-3 disabled:opacity-40`}><ChevronLeft className="h-4 w-4" />Atrás</button>
            <button onClick={() => setI((v) => Math.min(recorrido.length - 1, v + 1))} disabled={i === recorrido.length - 1} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-40">Siguiente<ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      </Card>

      <div className="space-y-6">
        <Card>
          <h3 className="text-lg">Tu lugar</h3>
          <label className="mt-3 block text-sm text-muted-foreground">¿Cómo se llama?
            <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Por ejemplo: la cabaña del bosque" className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />
          </label>
          <label className="mt-3 block text-sm text-muted-foreground">¿Qué lo hace tranquilo?
            <textarea value={detalle} onChange={(e) => setDetalle(e.target.value)} rows={4} placeholder="Escribe lo que quieras: sonidos, colores, quién está…" className="mt-1 w-full resize-none rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />
          </label>
          {nombre && <p className="mt-3 rounded-xl bg-sand px-3 py-2 font-display text-lg">{nombre}</p>}
        </Card>
        <Card>
          <h3 className="text-lg">¿Quieres dibujarlo?</h3>
          <p className="mt-1 text-sm text-muted-foreground">Abre la pizarra y dibuja el lugar. Lo que escribiste aquí se queda en esta pantalla.</p>
          <button onClick={() => navigate({ search: (prev) => ({ ...prev, actividad: "pizarra" }) })} className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90">
            <Brush className="h-4 w-4" />Ir a la pizarra
          </button>
        </Card>
      </div>
    </div>
  );
}
