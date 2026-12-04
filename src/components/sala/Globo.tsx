import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Card, btnGhost } from "@/components/app/ui";

type Ritmo = { label: string; inspira: number; sostiene: number; exhala: number };
const ritmos: Ritmo[] = [
  { label: "Lento", inspira: 4, sostiene: 2, exhala: 6 },
  { label: "Normal", inspira: 3, sostiene: 1, exhala: 4 },
  { label: "Rápido", inspira: 2, sostiene: 0, exhala: 3 },
];
type Fase = { id: "inspira" | "sostiene" | "exhala"; texto: string; s: number };
const instrucciones: Record<Fase["id"], string> = {
  inspira: "Inspira despacio por la nariz",
  sostiene: "Sostén un momento",
  exhala: "Exhala suave por la boca",
};

/** Respiración guiada: el globo crece al inspirar y se achica al exhalar. */
export function Globo() {
  const [ritmo, setRitmo] = useState(1);
  const [jugando, setJugando] = useState(false);
  const [fase, setFase] = useState(0);
  const [progreso, setProgreso] = useState(0);
  const [ciclos, setCiclos] = useState(0);
  const estado = useRef({ f: 0, p: 0 });

  const r = ritmos[ritmo] ?? ritmos[1]!;
  const posibles: Fase[] = [
    { id: "inspira", texto: instrucciones.inspira, s: r.inspira },
    { id: "sostiene", texto: instrucciones.sostiene, s: r.sostiene },
    { id: "exhala", texto: instrucciones.exhala, s: r.exhala },
  ];
  const fases = posibles.filter((f) => f.s > 0);

  useEffect(() => {
    if (!jugando) return;
    let raf = 0;
    let ultimo = performance.now();
    const tick = (ahora: number) => {
      const dt = Math.min(0.05, (ahora - ultimo) / 1000);
      ultimo = ahora;
      const e = estado.current;
      e.p += dt;
      const dur = fases[e.f]?.s ?? 1;
      if (e.p >= dur) {
        e.p = 0;
        e.f = (e.f + 1) % fases.length;
        if (e.f === 0) setCiclos((c) => c + 1);
      }
      setFase(e.f);
      setProgreso(e.p);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // fases cambia con el ritmo: se reinicia la animación al elegir otro.
  }, [jugando, ritmo]); // eslint-disable-line react-hooks/exhaustive-deps

  const actual = fases[fase] ?? fases[0]!;
  const k = Math.min(1, progreso / actual.s);
  const escala = actual.id === "inspira" ? 0.6 + 0.5 * k : actual.id === "sostiene" ? 1.1 : 1.1 - 0.5 * k;
  const reiniciar = () => {
    estado.current = { f: 0, p: 0 };
    setFase(0); setProgreso(0); setCiclos(0); setJugando(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <Card className="flex flex-col items-center justify-center gap-6 py-10">
        <svg viewBox="0 0 200 240" className="h-64 w-56 sm:h-80 sm:w-72" role="img" aria-label="Globo que se infla y se desinfla">
          <g style={{ transform: `scale(${escala})`, transformOrigin: "100px 100px", transition: jugando ? "none" : "transform .4s" }}>
            <ellipse cx="100" cy="96" rx="62" ry="70" fill="var(--emo-calma)" stroke="var(--foreground)" strokeOpacity="0.18" strokeWidth="2" />
            <path d="M74 62q10-14 26-10" fill="none" stroke="var(--card)" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
            <path d="M92 165 100 178 108 165z" fill="var(--emo-calma)" stroke="var(--foreground)" strokeOpacity="0.18" strokeWidth="2" />
          </g>
          <path d="M100 178q10 14 0 26q-10 12 0 26" fill="none" stroke="var(--foreground)" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <div className="text-center">
          <p className="font-display text-2xl">{jugando ? actual.texto : "Cuando quieras, empezamos"}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {jugando ? `Quedan ${Math.max(1, Math.ceil(actual.s - progreso))} segundos` : `Ritmo ${r.label.toLowerCase()} · ${r.inspira} inspirando, ${r.exhala} exhaling`}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          <button onClick={() => setJugando((v) => !v)} className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90">
            {jugando ? <><Pause className="h-4 w-4" />Pausar</> : <><Play className="h-4 w-4" />Empezar</>}
          </button>
          <button onClick={reiniciar} className={btnGhost}><RotateCcw className="h-4 w-4" />Reiniciar</button>
        </div>
      </Card>

      <div className="space-y-6">
        <Card>
          <h3 className="text-lg">Elige el ritmo</h3>
          <p className="mt-1 text-sm text-muted-foreground">Puedes cambiarlo cuando quieras.</p>
          <div className="mt-3 inline-flex rounded-full bg-muted p-1 text-sm" role="group" aria-label="Ritmo de la respiración">
            {ritmos.map((x, i) => (
              <button key={x.label} onClick={() => { setRitmo(i); estado.current = { f: 0, p: 0 }; setFase(0); setProgreso(0); }} className={`rounded-full px-4 py-2 transition ${ritmo === i ? "bg-card font-medium shadow-soft" : ""}`}>{x.label}</button>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="text-lg">Cómo seguimos</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li className="rounded-xl bg-muted px-3 py-2">El globo crece mientras inspiras.</li>
            <li className="rounded-xl bg-sage-soft px-3 py-2">Se queda quieto un momento.</li>
            <li className="rounded-xl bg-sand px-3 py-2">Se achica mientras exhalas.</li>
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">Llevas {ciclos} {ciclos === 1 ? "respiración completa" : "respiraciones completas"}.</p>
        </Card>
      </div>
    </div>
  );
}
