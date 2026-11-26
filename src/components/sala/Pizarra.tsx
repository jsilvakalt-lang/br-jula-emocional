import { useEffect, useRef, useState } from "react";
import { Circle, Eraser, Minus, Pencil, Redo2, Square, Trash2, Type, Undo2 } from "lucide-react";
import { Card, btnGhost } from "@/components/app/ui";

type Herr = "lapiz" | "linea" | "rect" | "circulo" | "texto" | "borrador";
/** Cada trazo es un dato independiente con autor: así podrá enviarse a otro dispositivo cuando exista sincronización. */
export type Trazo = { herr: Herr; color: string; grosor: number; pts: [number, number][]; texto?: string; autor: string };

const herramientas: { id: Herr; label: string; icon: typeof Pencil }[] = [
  { id: "lapiz", label: "Lápiz", icon: Pencil }, { id: "linea", label: "Línea", icon: Minus }, { id: "rect", label: "Rectángulo", icon: Square },
  { id: "circulo", label: "Círculo", icon: Circle }, { id: "texto", label: "Texto", icon: Type }, { id: "borrador", label: "Borrador", icon: Eraser },
];
const tintas = Array.from({ length: 12 }, (_, i) => `--ink-${i + 1}`);
const resolver = (v: string) => getComputedStyle(document.documentElement).getPropertyValue(v).trim() || "black";

function pintar(ctx: CanvasRenderingContext2D, t: Trazo) {
  ctx.save();
  ctx.strokeStyle = ctx.fillStyle = t.color; ctx.lineWidth = t.grosor; ctx.lineCap = "round"; ctx.lineJoin = "round";
  if (t.herr === "borrador") ctx.globalCompositeOperation = "destination-out";
  const [a, b = a] = [t.pts[0], t.pts[t.pts.length - 1]];
  if (!a || !b) { ctx.restore(); return; }
  ctx.beginPath();
  if (t.herr === "lapiz" || t.herr === "borrador") {
    if (t.pts.length === 1) { ctx.arc(a[0], a[1], t.grosor / 2, 0, Math.PI * 2); ctx.fill(); }
    else { ctx.moveTo(a[0], a[1]); t.pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.stroke(); }
  } else if (t.herr === "linea") { ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  else if (t.herr === "rect") { ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]); }
  else if (t.herr === "circulo") { ctx.ellipse((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.abs(b[0] - a[0]) / 2, Math.abs(b[1] - a[1]) / 2, 0, 0, Math.PI * 2); ctx.stroke(); }
  else if (t.herr === "texto" && t.texto) { ctx.font = `${12 + t.grosor * 2}px "DM Sans", sans-serif`; ctx.textBaseline = "top"; ctx.fillText(t.texto, a[0], a[1]); }
  ctx.restore();
}

export function Pizarra({ rol }: { rol: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [trazos, setTrazos] = useState<Trazo[]>([]);
  const [pasado, setPasado] = useState<Trazo[][]>([]);
  const [futuro, setFuturo] = useState<Trazo[][]>([]);
  const [herr, setHerr] = useState<Herr>("lapiz");
  const [tinta, setTinta] = useState(tintas[0]!);
  const [grosor, setGrosor] = useState(4);
  const [texto, setTexto] = useState<{ x: number; y: number; v: string } | null>(null);
  const borrador = useRef<Trazo | null>(null);
  const trazosRef = useRef(trazos); trazosRef.current = trazos;

  const redibujar = () => {
    const c = ref.current; if (!c) return; const ctx = c.getContext("2d")!;
    ctx.clearRect(0, 0, c.width, c.height);
    [...trazosRef.current, ...(borrador.current ? [borrador.current] : [])].forEach((t) => pintar(ctx, t));
  };
  useEffect(() => {
    const c = ref.current!;
    const ajustar = () => { const r = c.getBoundingClientRect(); const d = window.devicePixelRatio || 1; c.width = r.width * d; c.height = r.height * d; c.getContext("2d")!.setTransform(d, 0, 0, d, 0, 0); redibujar(); };
    const ro = new ResizeObserver(ajustar); ro.observe(c); return () => ro.disconnect();
  }, []);
  useEffect(redibujar, [trazos]);

  const confirmar = (nuevos: Trazo[]) => { setPasado((p) => [...p, trazos]); setFuturo([]); setTrazos(nuevos); };
  const deshacer = () => { const prev = pasado[pasado.length - 1]; if (!prev) return; setFuturo((f) => [...f, trazos]); setPasado(pasado.slice(0, -1)); setTrazos(prev); };
  const rehacer = () => { const sig = futuro[futuro.length - 1]; if (!sig) return; setPasado((p) => [...p, trazos]); setFuturo(futuro.slice(0, -1)); setTrazos(sig); };
  const pos = (e: React.PointerEvent): [number, number] => { const r = ref.current!.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const guardarTexto = () => { if (texto?.v.trim()) confirmar([...trazos, { herr: "texto", color: resolver(tinta), grosor, pts: [[texto.x, texto.y]], texto: texto.v, autor: rol }]); setTexto(null); };

  const down = (e: React.PointerEvent) => {
    const p = pos(e);
    if (herr === "texto") { if (!texto) setTexto({ x: p[0], y: p[1], v: "" }); return; }
    ref.current!.setPointerCapture(e.pointerId);
    borrador.current = { herr, color: resolver(tinta), grosor: herr === "borrador" ? grosor * 4 : grosor, pts: [p], autor: rol }; redibujar();
  };
  const move = (e: React.PointerEvent) => {
    const t = borrador.current; if (!t) return; const p = pos(e);
    if (t.herr === "lapiz" || t.herr === "borrador") t.pts.push(p); else t.pts = [t.pts[0]!, p];
    redibujar();
  };
  const up = () => { const t = borrador.current; if (!t) return; borrador.current = null; confirmar([...trazos, t]); };

  return (
    <Card className="p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-1 rounded-full bg-muted p-1">
          {herramientas.map((h) => <button key={h.id} aria-label={h.label} title={h.label} onClick={() => setHerr(h.id)} className={`flex h-9 w-9 items-center justify-center rounded-full transition ${herr === h.id ? "bg-primary text-primary-foreground" : "hover:bg-card"}`}><h.icon className="h-4 w-4" /></button>)}
        </div>
        <label className="flex items-center gap-2 rounded-full bg-muted px-3 py-2 text-xs">Grosor
          <input type="range" min={1} max={30} value={grosor} onChange={(e) => setGrosor(+e.target.value)} className="w-24 accent-primary" />
          <span className="w-5 tabular-nums">{grosor}</span>
        </label>
        <div className="ml-auto flex gap-1">
          <button aria-label="Deshacer" title="Deshacer" disabled={!pasado.length} onClick={deshacer} className={`${btnGhost} px-3 disabled:opacity-40`}><Undo2 className="h-4 w-4" /></button>
          <button aria-label="Rehacer" title="Rehacer" disabled={!futuro.length} onClick={rehacer} className={`${btnGhost} px-3 disabled:opacity-40`}><Redo2 className="h-4 w-4" /></button>
          <button onClick={() => trazos.length && confirmar([])} className={btnGhost}><Trash2 className="h-4 w-4" />Limpiar</button>
        </div>
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {tintas.map((c) => <button key={c} aria-label="Color" onClick={() => { setTinta(c); if (herr === "borrador") setHerr("lapiz"); }} className={`h-7 w-7 rounded-full border-2 transition ${tinta === c ? "scale-110 border-foreground" : "border-border"}`} style={{ background: `var(${c})` }} />)}
        <span className="ml-auto text-xs text-muted-foreground">Dibujando como {rol}</span>
      </div>
      <div className="relative">
        <canvas ref={ref} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          className={`h-[420px] w-full touch-none rounded-xl bg-background sm:h-[480px] ${herr === "texto" ? "cursor-text" : "cursor-crosshair"}`} />
        {texto && (
          <input autoFocus value={texto.v} placeholder="Escribe y presiona Enter" onChange={(e) => setTexto({ ...texto, v: e.target.value })}
            onKeyDown={(e) => { if (e.key === "Enter") guardarTexto(); if (e.key === "Escape") setTexto(null); }} onBlur={guardarTexto}
            className="absolute rounded-md border border-primary bg-card px-2 py-1 text-sm outline-none" style={{ left: texto.x, top: texto.y, color: `var(${tinta})` }} />
        )}
      </div>
    </Card>
  );
}
