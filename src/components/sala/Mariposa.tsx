import { useEffect, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Card, btnGhost } from "@/components/app/ui";

const pasos = [
  "Cruza los brazos sobre el pecho: cada mano queda sobre el brazo contrario.",
  "Elige un lugar cómodo y baja la mirada si te ayuda.",
  "Toca despacio, una mano y luego la otra, como si fueran alas.",
  "Respira tranquilo mientras sigues tocando.",
  "Cuando te sientas más calmado o calmada, detente y quédate un momento así.",
];
const velocidades = [
  { label: "Muy despacio", ms: 1400 },
  { label: "Despacio", ms: 900 },
  { label: "Normal", ms: 650 },
];

/** Abrazo de mariposa: las manos se tocan alternadamente, al ritmo que elija la persona. */
export function Mariposa() {
  const [paso, setPaso] = useState(0);
  const [vel, setVel] = useState(1);
  const [activado, setActivado] = useState(false);
  const [lado, setLado] = useState<"izq" | "der">("izq");
  const [toques, setToques] = useState(0);

  useEffect(() => {
    if (!activado) return;
    const t = setInterval(() => {
      setLado((l) => (l === "izq" ? "der" : "izq"));
      setToques((c) => c + 1);
    }, velocidades[vel]?.ms ?? 900);
    return () => clearInterval(t);
  }, [activado, vel]);

  const mano = (l: "izq" | "der") => (
    <circle
      cx={l === "izq" ? 68 : 132}
      cy="140"
      r="14"
      fill={lado === l && activado ? "var(--emo-calma)" : "var(--card)"}
      stroke="var(--foreground)"
      strokeOpacity="0.25"
      strokeWidth="2"
    />
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <Card className="flex flex-col items-center gap-5 py-8">
        <svg viewBox="0 0 200 210" className="h-56 w-56 sm:h-72 sm:w-72" role="img" aria-label="Figura con los brazos cruzados y las manos sobre los brazos">
          <circle cx="100" cy="46" r="24" fill="var(--sand)" stroke="var(--foreground)" strokeOpacity="0.18" strokeWidth="2" />
          <path d="M62 92q38-16 76 0l10 82q-48 16-96 0z" fill="var(--sage-soft)" stroke="var(--foreground)" strokeOpacity="0.18" strokeWidth="2" />
          <path d="M70 108 130 140" stroke="var(--foreground)" strokeOpacity="0.3" strokeWidth="13" strokeLinecap="round" />
          <path d="M130 108 70 140" stroke="var(--foreground)" strokeOpacity="0.3" strokeWidth="13" strokeLinecap="round" />
          {mano("izq")}
          {mano("der")}
        </svg>
        <p className="font-display text-xl">{activado ? (lado === "izq" ? "mano izquierda…" : "mano derecha…") : "Toca a tu ritmo"}</p>
        <div className="flex flex-wrap justify-center gap-2">
          <button onClick={() => setActivado((v) => !v)} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90">
            {activado ? <><Pause className="h-4 w-4" />Pausar</> : <><Play className="h-4 w-4" />Tocar</>}
          </button>
          <button onClick={() => { setLado("izq"); setToques(0); }} className={btnGhost}><RotateCcwLike /></button>
        </div>
        <p className="text-sm text-muted-foreground">{toques} {toques === 1 ? "toque" : "toques"}</p>
      </Card>

      <div className="space-y-6">
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="text-lg">Paso {paso + 1} de {pasos.length}</h3>
            <div className="flex gap-1.5">{pasos.map((_, i) => <span key={i} className={`h-2 rounded-full transition-all ${i === paso ? "w-6 bg-primary" : "w-2 bg-border"}`} />)}</div>
          </div>
          <p key={paso} className="mt-3 min-h-16 animate-in fade-in text-lg leading-relaxed">{pasos[paso]}</p>
          <div className="mt-4 flex gap-2">
            <button onClick={() => setPaso((p) => Math.max(0, p - 1))} disabled={paso === 0} className={`${btnGhost} px-3 disabled:opacity-40`}><ChevronLeft className="h-4 w-4" /></button>
            {paso < pasos.length - 1
              ? <button onClick={() => setPaso((p) => p + 1)} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90">Siguiente<ChevronRight className="h-4 w-4" /></button>
              : <span className="inline-flex items-center gap-2 rounded-full bg-sage-soft px-5 py-2.5 text-sm font-medium"><Check className="h-4 w-4" />Listo</span>}
            <button onClick={() => setPaso(pasos.length - 1)} className={`${btnGhost} px-3 ml-auto`}><ChevronRight className="h-4 w-4" /></button>
          </div>
        </Card>
        <Card>
          <h3 className="text-lg">Velocidad de los toques</h3>
          <div className="mt-3 inline-flex rounded-full bg-muted p-1 text-sm" role="group" aria-label="Velocidad de los toques">
            {velocidades.map((v, i) => (
              <button key={v.label} onClick={() => setVel(i)} className={`rounded-full px-4 py-2 transition ${vel === i ? "bg-card font-medium shadow-soft" : ""}`}>{v.label}</button>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">Puedes tocar sin apretar y con la ropa puesta. Si algo molesta, se puede parar.</p>
        </Card>
      </div>
    </div>
  );
}

function RotateCcwLike() {
  return <span className="text-sm">Volver al principio</span>;
}
