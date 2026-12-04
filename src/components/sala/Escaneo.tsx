import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Card, btnGhost } from "@/components/app/ui";

type Zona = { id: string; nombre: string; guia: string };
const zonas: Zona[] = [
  { id: "pies", nombre: "Pies y piernas", guia: "Lleva la atención a los pies y las piernas. Quédate ahí un momento. ¿Cómo se sienten?" },
  { id: "abdomen", nombre: "Abdomen", guia: "Ahora el abdomen. Sin cambiar la respiración, fíjate si está suave o duro." },
  { id: "pecho", nombre: "Pecho y espalda", guia: "Siente el pecho y la espalda. ¿Sube y baja tranquilo o un poco apurado?" },
  { id: "manos", nombre: "Manos y brazos", guia: "Mueve un poco los dedos. ¿Las manos están calientes, frías, quietas?" },
  { id: "hombros", nombre: "Hombros y cuello", guia: "Deja caer los hombros. ¿Están arriba o pueden bajar un poco?" },
  { id: "cara", nombre: "Cara y mandíbula", guia: "Afloja la mandíbula y la frente. ¿Qué parte de la cara está apretada?" },
  { id: "cabeza", nombre: "Cabeza", guia: "Termina en la cabeza. Respira una última vez y quédate así unos segundos." },
];
const DUR = 25;

/** Guía breve de escaneo corporal: una zona a la vez, con pausa para anotar qué se siente. */
export function Escaneo() {
  const [i, setI] = useState(0);
  const [jugando, setJugando] = useState(false);
  const [t, setT] = useState(0);
  const [notas, setNotas] = useState<Record<string, string>>({});
  const actual = zonas[i] ?? zonas[0]!;

  useEffect(() => {
    if (!jugando) return;
    const id = setInterval(() => {
      setT((v) => {
        if (v + 0.2 >= DUR) {
          if (i >= zonas.length - 1) { setJugando(false); return DUR; }
          setI((k) => Math.min(zonas.length - 1, k + 1));
          return 0;
        }
        return v + 0.2;
      });
    }, 200);
    return () => clearInterval(id);
  }, [jugando, i]);

  const saltar = (d: number) => { setI((v) => Math.max(0, Math.min(zonas.length - 1, v + d))); setT(0); };

  const relleno = (id: string) => (id === actual.id ? "var(--emo-calma)" : "var(--sand)");
  const trazo = { stroke: "var(--foreground)", strokeOpacity: 0.18, strokeWidth: 2 };

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <Card className="flex flex-col items-center gap-3">
        <svg viewBox="0 0 160 300" className="h-72 w-40" role="img" aria-label="Figura humana con la zona en atención destacada">
          <circle cx="80" cy="36" r="22" fill={relleno("cabeza")} {...trazo} />
          <ellipse cx="80" cy="44" rx="14" ry="9" fill={relleno("cara")} {...trazo} />
          <rect x="72" y="56" width="16" height="12" rx="5" fill={relleno("hombros")} {...trazo} />
          <rect x="44" y="68" width="72" height="16" rx="8" fill={relleno("hombros")} {...trazo} />
          <rect x="52" y="84" width="56" height="40" rx="10" fill={relleno("pecho")} {...trazo} />
          <rect x="54" y="124" width="52" height="38" rx="10" fill={relleno("abdomen")} {...trazo} />
          <rect x="30" y="76" width="14" height="70" rx="7" fill={relleno("manos")} {...trazo} />
          <rect x="116" y="76" width="14" height="70" rx="7" fill={relleno("manos")} {...trazo} />
          <circle cx="37" cy="152" r="9" fill={relleno("manos")} {...trazo} />
          <circle cx="123" cy="152" r="9" fill={relleno("manos")} {...trazo} />
          <rect x="58" y="162" width="18" height="92" rx="9" fill={relleno("pies")} {...trazo} />
          <rect x="84" y="162" width="18" height="92" rx="9" fill={relleno("pies")} {...trazo} />
          <ellipse cx="67" cy="258" rx="11" ry="7" fill={relleno("pies")} {...trazo} />
          <ellipse cx="93" cy="258" rx="11" ry="7" fill={relleno("pies")} {...trazo} />
        </svg>
        <div className="w-full">
          <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${(t / DUR) * 100}%` }} /></div>
          <p className="mt-1 text-center text-xs text-muted-foreground">{Math.max(0, Math.ceil(DUR - t))} s · zona {i + 1} de {zonas.length}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <button onClick={() => setJugando((v) => !v)} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90">
            {jugando ? <><Pause className="h-4 w-4" />Pausar</> : <><Play className="h-4 w-4" />Seguir</>}
          </button>
          <button onClick={() => saltar(-1)} disabled={i === 0} className={`${btnGhost} px-3 disabled:opacity-40`}><ChevronLeft className="h-4 w-4" /></button>
          <button onClick={() => saltar(1)} disabled={i === zonas.length - 1} className={`${btnGhost} px-3 disabled:opacity-40`}><ChevronRight className="h-4 w-4" /></button>
        </div>
      </Card>

      <div className="space-y-6">
        <Card>
          <h2 className="text-xl">{actual.nombre}</h2>
          <p key={actual.id} className="mt-2 min-h-14 animate-in fade-in text-lg leading-relaxed">{actual.guia}</p>
          <label className="mt-4 block text-sm text-muted-foreground">¿Qué notaste aquí? (opcional)
            <input
              value={notas[actual.id] ?? ""}
              onChange={(e) => setNotas((n) => ({ ...n, [actual.id]: e.target.value }))}
              placeholder="Por ejemplo: un poco de presión"
              className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
            />
          </label>
        </Card>
        <Card>
          <h3 className="text-lg">Lo que anotaste</h3>
          {Object.keys(notas).filter((k) => (notas[k] ?? "").trim()).length === 0
            ? <p className="mt-2 text-sm text-muted-foreground">Todavía no hay notas. Se quedan en esta pantalla: nada se guarda ni se envía.</p>
            : <ul className="mt-3 space-y-2">{zonas.filter((z) => (notas[z.id] ?? "").trim()).map((z) => (
                <li key={z.id} className="rounded-xl bg-muted px-3 py-2 text-sm"><b className="font-medium">{z.nombre}</b> · {notas[z.id]}</li>
              ))}</ul>}
          {Object.keys(notas).length > 0 && <button onClick={() => setNotas({})} className={`${btnGhost} mt-4`}>Borrar las notas</button>}
        </Card>
      </div>
    </div>
  );
}
