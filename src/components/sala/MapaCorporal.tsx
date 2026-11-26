import { useId, useRef, useState } from "react";
import { Eraser, Minus, Paintbrush, Plus, RotateCcw, Undo2 } from "lucide-react";
import { Card, btnGhost } from "@/components/app/ui";
import { EmotionFace } from "@/components/app/EmotionFace";
import { emociones, nivelIntensidad, type Edad, type EmocionId } from "@/lib/emociones";

type Marca = { emocion: EmocionId; tinta: string; grosor: number; pts: [number, number][] };
const tintas = ["--ink-3", "--ink-4", "--ink-5", "--ink-6", "--ink-8", "--ink-9", "--ink-10", "--ink-11", "--ink-2", "--ink-1"];
const preguntas: Record<Edad, string[]> = {
  ninos: ["¿Dónde sientes esta emoción?", "¿Cómo se siente en esa parte del cuerpo?", "¿Qué tan grande es?", "¿Qué necesitas ahora?"],
  adolescentes: ["¿Dónde sientes esta emoción?", "¿Cómo se siente en esa parte del cuerpo?", "¿Qué tan intensa es?", "¿Qué crees que necesitas en este momento?"],
};
const etiquetaNivel = { baja: "Intensidad baja", moderada: "Intensidad moderada", alta: "Intensidad alta" };
const colorNivel = { baja: "var(--semaforo-verde)", moderada: "var(--semaforo-amarillo)", alta: "var(--semaforo-rojo)" };

function Cuerpo() {
  return <>
    <circle cx="100" cy="44" r="30" />
    <rect x="88" y="66" width="24" height="22" rx="8" />
    <rect x="58" y="84" width="84" height="132" rx="30" />
    <rect x="30" y="92" width="26" height="128" rx="13" transform="rotate(9 43 92)" />
    <rect x="144" y="92" width="26" height="128" rx="13" transform="rotate(-9 157 92)" />
    <rect x="63" y="190" width="34" height="182" rx="17" />
    <rect x="103" y="190" width="34" height="182" rx="17" />
    <ellipse cx="76" cy="374" rx="22" ry="10" />
    <ellipse cx="124" cy="374" rx="22" ry="10" />
  </>;
}

export function MapaCorporal({ edad }: { edad: Edad }) {
  const clip = useId();
  const svg = useRef<SVGSVGElement>(null);
  const [emocion, setEmocion] = useState<EmocionId>("ansiedad");
  const [tinta, setTinta] = useState(emociones.find((e) => e.id === "ansiedad")!.tinta);
  const [grosor, setGrosor] = useState(14);
  const [modo, setModo] = useState<"pintar" | "borrar">("pintar");
  const [marcas, setMarcas] = useState<Marca[]>([]);
  const [intensidad, setIntensidad] = useState(5);
  const actual = useRef<Marca | null>(null);
  const [, refrescar] = useState(0);

  const punto = (e: React.PointerEvent): [number, number] => {
    const s = svg.current!; const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const r = p.matrixTransform(s.getScreenCTM()!.inverse()); return [r.x, r.y];
  };
  const borrarEn = ([x, y]: [number, number]) => setMarcas((ms) => ms.filter((m) => !m.pts.some(([a, b]) => Math.hypot(a - x, b - y) < m.grosor / 2 + 8)));
  const down = (e: React.PointerEvent) => {
    svg.current!.setPointerCapture(e.pointerId); const p = punto(e);
    if (modo === "borrar") { borrarEn(p); actual.current = { emocion, tinta, grosor: 0, pts: [] }; return; }
    actual.current = { emocion, tinta, grosor, pts: [p] }; refrescar((n) => n + 1);
  };
  const move = (e: React.PointerEvent) => {
    const m = actual.current; if (!m) return; const p = punto(e);
    if (modo === "borrar") return borrarEn(p);
    const u = m.pts[m.pts.length - 1]!; if (Math.hypot(u[0] - p[0], u[1] - p[1]) > 2) { m.pts.push(p); refrescar((n) => n + 1); }
  };
  const up = () => { const m = actual.current; actual.current = null; if (m && m.pts.length) setMarcas((ms) => [...ms, m]); };
  const elegirEmocion = (id: EmocionId) => { setEmocion(id); setTinta(emociones.find((e) => e.id === id)!.tinta); setModo("pintar"); };
  const reiniciar = () => { setMarcas([]); setIntensidad(5); setModo("pintar"); };

  const nivel = nivelIntensidad(intensidad);
  const usadas = emociones.filter((e) => marcas.some((m) => m.emocion === e.id));
  const todas = actual.current && actual.current.pts.length ? [...marcas, actual.current] : marcas;
  const emo = emociones.find((e) => e.id === emocion)!;

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <div className="space-y-4">
        <Card className="p-4">
          <p className="text-sm font-medium">1. Elige una emoción</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {emociones.map((e) => <button key={e.id} onClick={() => elegirEmocion(e.id)} className={`flex flex-col items-center rounded-xl p-2 text-[11px] transition ${emocion === e.id ? `${e.fondo} ring-2 ring-foreground/40` : "hover:bg-muted"}`}><EmotionFace id={e.id} sobrio={edad === "adolescentes"} className="h-9 w-9" />{e.nombre}</button>)}
          </div>
        </Card>
        <Card className="p-4">
          <p className="text-sm font-medium">2. Elige un color y marca en la figura</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {tintas.map((c) => <button key={c} aria-label="Color" onClick={() => { setTinta(c); setModo("pintar"); }} className={`h-8 w-8 rounded-full border-2 transition ${tinta === c && modo === "pintar" ? "scale-110 border-foreground" : "border-border"}`} style={{ background: `var(${c})` }} />)}
          </div>
          <label className="mt-4 flex items-center gap-2 text-xs">Tamaño<input type="range" min={6} max={30} value={grosor} onChange={(e) => setGrosor(+e.target.value)} className="flex-1 accent-primary" /></label>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={() => setModo("pintar")} className={`${btnGhost} px-3 ${modo === "pintar" ? "bg-sage-soft" : ""}`}><Paintbrush className="h-4 w-4" />Marcar</button>
            <button onClick={() => setModo("borrar")} className={`${btnGhost} px-3 ${modo === "borrar" ? "bg-sage-soft" : ""}`}><Eraser className="h-4 w-4" />Borrar</button>
            <button aria-label="Deshacer última marca" disabled={!marcas.length} onClick={() => setMarcas(marcas.slice(0, -1))} className={`${btnGhost} px-3 disabled:opacity-40`}><Undo2 className="h-4 w-4" /></button>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_auto]">
        <Card className="flex flex-col items-center p-4">
          <p className="mb-2 text-sm text-muted-foreground">{modo === "borrar" ? "Toca una marca para borrarla" : <>Marcando <b className="font-medium text-foreground">{emo.nombre}</b></>}</p>
          <svg ref={svg} viewBox="0 0 200 390" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            className={`h-[440px] w-full max-w-[260px] touch-none select-none sm:h-[520px] ${modo === "borrar" ? "cursor-pointer" : "cursor-crosshair"}`} role="img" aria-label="Figura humana para marcar emociones">
            <defs><clipPath id={clip}><Cuerpo /></clipPath></defs>
            <g fill="var(--border)" stroke="var(--muted-foreground)" strokeOpacity="0.5" strokeWidth="5"><Cuerpo /></g>
            <g fill="var(--card)"><Cuerpo /></g>
            <g clipPath={`url(#${clip})`} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.8">
              {todas.map((m, i) => m.pts.length === 1
                ? <circle key={i} cx={m.pts[0]![0]} cy={m.pts[0]![1]} r={m.grosor / 2} fill={`var(${m.tinta})`} />
                : <polyline key={i} points={m.pts.map((p) => p.join(",")).join(" ")} stroke={`var(${m.tinta})`} strokeWidth={m.grosor} />)}
            </g>
          </svg>
          {usadas.length > 0 && (
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {usadas.map((e) => <span key={e.id} className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs">{[...new Set(marcas.filter((m) => m.emocion === e.id).map((m) => m.tinta))].map((t) => <span key={t} className="h-3 w-3 rounded-full" style={{ background: `var(${t})` }} />)}{e.nombre}</span>)}
            </div>
          )}
        </Card>

        <Card className="flex flex-col items-center p-4 md:w-40">
          <p className="text-sm font-medium">3. Intensidad</p>
          <div className="mt-3 flex items-center gap-3 md:flex-col">
            <button aria-label="Subir intensidad" onClick={() => setIntensidad(Math.min(10, intensidad + 1))} className={`${btnGhost} px-2 py-2`}><Plus className="h-4 w-4" /></button>
            <div className="flex flex-col-reverse items-center">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((v) => (
                <button key={v} aria-label={`Intensidad ${v}`} onClick={() => setIntensidad(v)} className={`my-0.5 flex h-7 w-12 items-center justify-center rounded-lg text-xs transition ${v <= intensidad ? "font-medium text-foreground" : "bg-muted text-muted-foreground"}`} style={v <= intensidad ? { background: colorNivel[nivelIntensidad(v)] } : undefined}>{v}</button>
              ))}
              <div className="mt-1 h-12 w-12 rounded-full border-4 border-card shadow-soft" style={{ background: colorNivel[nivel] }} />
            </div>
            <button aria-label="Bajar intensidad" onClick={() => setIntensidad(Math.max(1, intensidad - 1))} className={`${btnGhost} px-2 py-2`}><Minus className="h-4 w-4" /></button>
          </div>
          <p className="mt-3 font-display text-3xl">{intensidad}</p>
          <p className="text-center text-xs text-muted-foreground">{etiquetaNivel[nivel]}</p>
        </Card>

        <Card className="md:col-span-2">
          <h3 className="text-lg">Preguntas de apoyo</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">{preguntas[edad].map((p) => <li key={p} className="rounded-xl bg-muted px-3 py-2 text-sm">{p}</li>)}</ul>
          <button onClick={reiniciar} className={`${btnGhost} mt-4`}><RotateCcw className="h-4 w-4" />Comenzar de nuevo</button>
        </Card>
      </div>
    </div>
  );
}
