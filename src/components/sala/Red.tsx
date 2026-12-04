import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Card, btn, btnGhost } from "@/components/app/ui";

type Nodo = { id: number; nombre: string; quien: string; tipo: "bien" | "cuesta"; ayuda: string; x: number; y: number; anillo: 1 | 2 | 3 };
const quienes = ["Familia", "Amistad", "Colegio", "Alguien de salud", "Otra persona", "Animal u objeto"];
const anillos: { n: 1 | 2 | 3; label: string; clase: string }[] = [
  { n: 1, label: "Muy cerca", clase: "bg-sage-soft" },
  { n: 2, label: "Cerca", clase: "bg-sand" },
  { n: 3, label: "A veces", clase: "bg-clay-soft" },
];

/** Mapa de relaciones: las personas se sueltan en el dibujo y quedan más o menos cerca del centro. */
export function Red() {
  const [nodos, setNodos] = useState<Nodo[]>([]);
  const [nombre, setNombre] = useState("");
  const [quien, setQuien] = useState(quienes[0]!);
  const [tipo, setTipo] = useState<"bien" | "cuesta">("bien");
  const [ayuda, setAyuda] = useState("");
  const [sel, setSel] = useState<number | null>(null);
  const [arrastrando, setArrastrando] = useState<number | null>(null);

  const anilloDesde = (x: number, y: number): 1 | 2 | 3 => {
    const d = Math.hypot(x - 50, y - 50);
    return d < 17 ? 1 : d < 33 ? 2 : 3;
  };
  const punto = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };
  const agregar = (e: React.PointerEvent<HTMLDivElement>) => {
    if (arrastrando !== null || !nombre.trim()) return;
    const { x, y } = punto(e);
    if (Math.hypot(x - 50, y - 50) > 48) return;
    const n: Nodo = { id: Date.now(), nombre: nombre.trim(), quien, tipo, ayuda: ayuda.trim(), x, y, anillo: anilloDesde(x, y) };
    setNodos((l) => [...l, n]);
    setNombre(""); setAyuda(""); setSel(n.id);
  };
  const mover = (e: React.PointerEvent<HTMLDivElement>) => {
    if (arrastrando === null) return;
    const { x, y } = punto(e);
    const d = Math.hypot(x - 50, y - 50);
    if (d > 48) return;
    setNodos((l) => l.map((n) => (n.id === arrastrando ? { ...n, x, y, anillo: anilloDesde(x, y) } : n)));
  };
  const seleccionado = nodos.find((n) => n.id === sel) ?? null;

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <Card className="p-4 sm:p-6">
        <div
          className="relative mx-auto aspect-square w-full max-w-xl touch-none rounded-full bg-muted"
          onPointerDown={agregar}
          onPointerMove={mover}
          onPointerUp={() => setArrastrando(null)}
          onPointerLeave={() => setArrastrando(null)}
        >
          {anillos.map((a) => (
            <div key={a.n} className={`pointer-events-none absolute rounded-full border border-border ${a.clase}`} style={{ inset: `${(a.n - 1) * 16 + 2}%` }} />
          ))}
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
          {nodos.map((n) => (
            <button
              key={n.id}
              onPointerDown={(e) => { e.stopPropagation(); setArrastrando(n.id); setSel(n.id); }}
              onPointerUp={(e) => { e.stopPropagation(); setArrastrando(null); }}
              className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full px-2.5 py-1.5 text-xs shadow-soft transition ${sel === n.id ? "ring-2 ring-primary" : ""} ${n.tipo === "bien" ? "bg-card" : "bg-clay-soft"}`}
              style={{ left: `${n.x}%`, top: `${n.y}%`, touchAction: "none" }}
            >
              <span className={`h-2 w-2 rounded-full ${n.tipo === "bien" ? "bg-semaforo-verde" : "bg-semaforo-amarillo"}`} />
              {n.nombre}
            </button>
          ))}
          {nodos.length === 0 && <p className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 px-8 text-center text-sm text-muted-foreground">Escribe un nombre y toca el dibujo para soltar a esa persona.</p>}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {anillos.map((a) => <span key={a.n} className={`rounded-full px-3 py-1 text-xs ${a.clase}`}>{a.label}</span>)}
          <span className="rounded-full bg-card px-3 py-1 text-xs">· verde: me hace bien · amarillo: me cuesta</span>
        </div>
      </Card>

      <div className="space-y-6">
        <Card>
          <h3 className="text-lg">Agregar a alguien</h3>
          <input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Nombre o apodo" className="mt-3 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />
          <div className="mt-3 flex flex-wrap gap-2">
            {quienes.map((q) => <button key={q} onClick={() => setQuien(q)} className={`rounded-full px-3 py-1.5 text-xs transition ${quien === q ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`}>{q}</button>)}
          </div>
          <div className="mt-3 inline-flex rounded-full bg-muted p-1 text-xs" role="group" aria-label="Cómo se siente con esa persona">
            {(["bien", "cuesta"] as const).map((t) => <button key={t} onClick={() => setTipo(t)} className={`rounded-full px-3 py-1.5 transition ${tipo === t ? "bg-card font-medium shadow-soft" : ""}`}>{t === "bien" ? "Me hace bien" : "Me cuesta"}</button>)}
          </div>
          <input value={ayuda} onChange={(e) => setAyuda(e.target.value)} placeholder="¿En qué me ayuda, o qué pasa?" className="mt-3 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />
          <p className="mt-3 text-sm text-muted-foreground">{nombre.trim() ? "Toca el dibujo para soltarlo." : "Primero escribe un nombre."}</p>
        </Card>
        <Card>
          <h3 className="text-lg">Mi red</h3>
          {nodos.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">Aún no hay nadie. Todo se queda en esta pantalla.</p> : (
            <ul className="mt-3 space-y-2">
              {nodos.map((n) => (
                <li key={n.id} className={`rounded-xl px-3 py-2 text-sm ${sel === n.id ? "bg-sage-soft" : "bg-muted"}`}>
                  <button onClick={() => setSel(n.id)} className="w-full text-left">
                    <b className="font-medium">{n.nombre}</b> · {n.quien} · {anillos.find((a) => a.n === n.anillo)?.label.toLowerCase()}
                    {n.ayuda && <span className="block text-muted-foreground">{n.ayuda}</span>}
                  </button>
                </li>
              ))}
            </ul>
          )}
          {seleccionado && (
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={() => { setNodos((l) => l.filter((n) => n.id !== seleccionado.id)); setSel(null); }} className={`${btnGhost} text-destructive`}><Trash2 className="h-4 w-4" />Quitar</button>
              <button onClick={() => setSel(null)} className={btn}>Seguir</button>
            </div>
          )}
          {nodos.length > 0 && <button onClick={() => { setNodos([]); setSel(null); }} className={`${btnGhost} mt-4`}>Vaciar el mapa</button>}
        </Card>
      </div>
    </div>
  );
}
