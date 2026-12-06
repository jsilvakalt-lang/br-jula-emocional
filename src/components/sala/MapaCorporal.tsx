import { useId, useRef, useState } from "react";
import { Eraser, Paintbrush, Pencil, RotateCcw, Trash2, Undo2, X } from "lucide-react";
import { Card, btn, btnGhost } from "@/components/app/ui";
import { Cuerpo, CuerpoPintado, Trazos } from "@/components/app/Cuerpo";
import { emociones, nivelIntensidad, type Edad, type EmocionId } from "@/lib/emociones";
import { alternarSensacion, colores, coloresUsados, faltantes, nombreColor, sensaciones, sensacionesLista, tintaDe, type ColorId, type Marca, type Registro } from "@/lib/mapaCorporal";

const preguntas: Record<Edad, string[]> = {
  ninos: ["¿Dónde sientes esta emoción?", "¿Cómo se siente en esa parte del cuerpo?", "¿Qué tan grande es?", "¿Qué necesitas ahora?"],
  adolescentes: ["¿Dónde sientes esta emoción?", "¿Cómo se siente en esa parte del cuerpo?", "¿Qué tan intensa es?", "¿Qué crees que necesitas en este momento?"],
};
const etiquetaNivel = { baja: "Intensidad baja", moderada: "Intensidad moderada", alta: "Intensidad alta" };
const colorNivel = { baja: "var(--semaforo-verde)", moderada: "var(--semaforo-amarillo)", alta: "var(--semaforo-rojo)" };
const nombreEmocion = (id: EmocionId) => emociones.find((e) => e.id === id)!.nombre;
const chip = (activo: boolean) => `rounded-full px-3 py-1.5 text-sm transition ${activo ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`;

export function MapaCorporal({ edad }: { edad: Edad }) {
  const clip = useId();
  const svg = useRef<SVGSVGElement>(null);
  const actual = useRef<Marca | null>(null);
  const contador = useRef(0);
  const [, refrescar] = useState(0);
  const [emocion, setEmocion] = useState<EmocionId | null>(null);
  const [color, setColor] = useState<ColorId | null>(null);
  const [grosor, setGrosor] = useState(14);
  const [modo, setModo] = useState<"pintar" | "borrar">("pintar");
  const [marcas, setMarcas] = useState<Marca[]>([]);
  const [sens, setSens] = useState<string[]>([]);
  const [otra, setOtra] = useState("");
  const [intensidad, setIntensidad] = useState(5);
  const [registros, setRegistros] = useState<Registro[]>([]);
  const [editando, setEditando] = useState<string | null>(null);

  const falta = faltantes({ emocion, sensaciones: sens, marcas });
  const nivel = nivelIntensidad(intensidad);
  const propias = sens.filter((s) => !sensacionesLista.includes(s));
  const todas = actual.current && actual.current.pts.length ? [...marcas, actual.current] : marcas;

  /** Deja todo en blanco para el siguiente registro. */
  const limpiar = () => { setEmocion(null); setColor(null); setModo("pintar"); setMarcas([]); setSens([]); setOtra(""); setIntensidad(5); setEditando(null); actual.current = null; };

  const punto = (e: React.PointerEvent): [number, number] => {
    const s = svg.current!; const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const r = p.matrixTransform(s.getScreenCTM()!.inverse()); return [r.x, r.y];
  };
  const borrarEn = ([x, y]: [number, number]) => setMarcas((ms) => ms.filter((m) => !m.pts.some(([a, b]) => Math.hypot(a - x, b - y) < m.grosor / 2 + 8)));
  const down = (e: React.PointerEvent) => {
    const p = punto(e);
    if (modo === "pintar" && !color) return;
    svg.current!.setPointerCapture(e.pointerId);
    if (modo === "borrar") { borrarEn(p); actual.current = { color: color ?? "negro", grosor: 0, pts: [] }; return; }
    actual.current = { color: color!, grosor, pts: [p] }; refrescar((n) => n + 1);
  };
  const move = (e: React.PointerEvent) => {
    const m = actual.current; if (!m) return; const p = punto(e);
    if (modo === "borrar") return borrarEn(p);
    const u = m.pts[m.pts.length - 1]!; if (Math.hypot(u[0] - p[0], u[1] - p[1]) > 2) { m.pts.push(p); refrescar((n) => n + 1); }
  };
  const up = () => { const m = actual.current; actual.current = null; if (m && m.pts.length) setMarcas((ms) => [...ms, m]); };

  const agregarOtra = () => {
    const t = otra.trim().slice(0, 30);
    if (t && !sens.some((s) => s.toLowerCase() === t.toLowerCase())) setSens([...sens, t]);
    setOtra("");
  };
  const guardar = () => {
    if (falta.length || !emocion) return;
    const datos = { emocion, sensaciones: sens, intensidad, marcas };
    if (editando) setRegistros((rs) => rs.map((r) => (r.id === editando ? { ...r, ...datos } : r)));
    else { contador.current += 1; setRegistros((rs) => [...rs, { id: `r${contador.current}`, ...datos }]); }
    limpiar();
  };
  const editar = (r: Registro) => {
    setEditando(r.id); setEmocion(r.emocion); setSens([...r.sensaciones]); setIntensidad(r.intensidad); setModo("pintar");
    setMarcas(r.marcas.map((m) => ({ ...m, pts: [...m.pts] }))); setColor(r.marcas.at(-1)?.color ?? null);
  };
  const eliminar = (id: string) => { setRegistros((rs) => rs.filter((r) => r.id !== id)); if (editando === id) limpiar(); };

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <div className="space-y-4">
        <Card className="p-4">
          <p className="text-sm font-medium">1. Elige una emoción</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {emociones.map((e) => (
              <button key={e.id} aria-pressed={emocion === e.id} onClick={() => setEmocion(e.id)} className={`rounded-xl px-2 py-2.5 text-sm transition ${emocion === e.id ? "bg-sage-soft font-medium ring-2 ring-foreground/40" : "bg-muted hover:bg-secondary"}`}>{e.nombre}</button>
            ))}
          </div>
        </Card>
        <Card className="p-4">
          <p className="text-sm font-medium">2. Elige un color para pintar</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {colores.map((c) => (
              <button key={c.id} aria-label={c.nombre} title={c.nombre} aria-pressed={color === c.id} onClick={() => { setColor(c.id); setModo("pintar"); }} className={`h-9 w-9 rounded-full border-2 transition ${color === c.id && modo === "pintar" ? "scale-110 border-foreground" : "border-border"}`} style={{ background: `var(${c.tinta})` }} />
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{color ? `Color: ${nombreColor(color)}` : "Todavía no eliges un color."}</p>
          <label className="mt-3 flex items-center gap-2 text-xs">Tamaño<input type="range" min={6} max={30} value={grosor} onChange={(e) => setGrosor(+e.target.value)} className="flex-1 accent-primary" /></label>
          <div className="mt-3 flex flex-wrap gap-2">
            <button aria-pressed={modo === "pintar"} onClick={() => setModo("pintar")} className={`${btnGhost} px-3 ${modo === "pintar" ? "bg-sage-soft" : ""}`}><Paintbrush className="h-4 w-4" />Pintar</button>
            <button aria-pressed={modo === "borrar"} onClick={() => setModo("borrar")} className={`${btnGhost} px-3 ${modo === "borrar" ? "bg-sage-soft" : ""}`}><Eraser className="h-4 w-4" />Borrar</button>
            <button aria-label="Deshacer última pintura" disabled={!marcas.length} onClick={() => setMarcas(marcas.slice(0, -1))} className={`${btnGhost} px-3 disabled:opacity-40`}><Undo2 className="h-4 w-4" /></button>
          </div>
        </Card>
        <Card className="p-4">
          <p className="text-sm font-medium">3. ¿Cómo se siente? <span className="font-normal text-muted-foreground">Puedes elegir todas las que quieras.</span></p>
          <div className="mt-3 space-y-3">
            {sensaciones.map((g) => (
              <div key={g.grupo}>
                <p className="mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">{g.grupo}</p>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => <button key={s} aria-pressed={sens.includes(s)} onClick={() => setSens(alternarSensacion(sens, s))} className={chip(sens.includes(s))}>{s}</button>)}
                </div>
              </div>
            ))}
            <div>
              <p className="mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">Otra</p>
              <div className="flex gap-2">
                <input value={otra} onChange={(e) => setOtra(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); agregarOtra(); } }} placeholder="Escribe cómo se siente" maxLength={30} className="min-w-0 flex-1 rounded-xl border border-input bg-background px-3 py-2 text-sm" />
                <button onClick={agregarOtra} disabled={!otra.trim()} className={`${btnGhost} px-3 disabled:opacity-40`}>Agregar</button>
              </div>
              {propias.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {propias.map((s) => <button key={s} aria-label={`Quitar ${s}`} onClick={() => setSens(alternarSensacion(sens, s))} className={`${chip(true)} inline-flex items-center gap-1`}>{s}<X className="h-3 w-3" /></button>)}
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_auto]">
        <Card className="flex flex-col items-center p-4">
          <p className="mb-2 text-center text-sm font-medium">4. Pinta dónde lo sientes{" "}
            <span className="font-normal text-muted-foreground">{modo === "borrar" ? "· Toca una pintura para borrarla" : emocion ? `· ${nombreEmocion(emocion)}` : ""}</span></p>
          <svg ref={svg} viewBox="0 0 200 390" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
            className={`h-[440px] w-full max-w-[260px] touch-none select-none sm:h-[520px] ${modo === "borrar" ? "cursor-pointer" : color ? "cursor-crosshair" : "cursor-not-allowed"}`} role="img" aria-label="Figura humana para pintar dónde se siente la emoción">
            <defs><clipPath id={clip}><Cuerpo /></clipPath></defs>
            <g fill="var(--border)" stroke="var(--muted-foreground)" strokeOpacity="0.5" strokeWidth="5"><Cuerpo /></g>
            <g fill="var(--card)"><Cuerpo /></g>
            <g clipPath={`url(#${clip})`} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"><Trazos marcas={todas} /></g>
          </svg>
          <p className="mt-2 min-h-5 text-center text-sm text-muted-foreground">{modo === "pintar" && !color ? "Elige un color para poder pintar." : ""}</p>
        </Card>

        <Card className="flex flex-col items-center p-4 md:w-44">
          <p className="text-sm font-medium">5. Intensidad</p>
          <div className="mt-3 grid grid-cols-5 gap-1.5 md:grid-cols-2">
            {Array.from({ length: 10 }, (_, i) => i + 1).map((v) => (
              <button key={v} aria-label={`Intensidad ${v}`} aria-pressed={intensidad === v} onClick={() => setIntensidad(v)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm transition ${intensidad === v ? "font-medium text-foreground ring-2 ring-foreground/50" : v < intensidad ? "text-foreground/80" : "bg-muted text-muted-foreground"}`}
                style={v <= intensidad ? { background: colorNivel[nivelIntensidad(v)] } : undefined}>{v}</button>
            ))}
          </div>
          <p className="mt-3 font-display text-3xl">{intensidad}</p>
          <p className="text-center text-xs text-muted-foreground">{etiquetaNivel[nivel]}</p>
        </Card>

        <Card className="md:col-span-2">
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={guardar} disabled={falta.length > 0} className={`${btn} disabled:opacity-50`}>{editando ? "Guardar cambios" : "Agregar al registro"}</button>
            {editando && <button onClick={limpiar} className={btnGhost}>Cancelar edición</button>}
            {falta.length > 0 && <p className="text-sm text-muted-foreground">Falta: {falta.join(", ")}.</p>}
          </div>
        </Card>

        <Card className="md:col-span-2">
          <h3 className="text-lg">Registro</h3>
          {registros.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">Aún no hay registros. Cada emoción que agregues aparecerá aquí.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {registros.map((r) => (
                <li key={r.id} className={`flex items-center gap-3 rounded-xl p-3 ${editando === r.id ? "bg-sage-soft" : "bg-muted"}`}>
                  <CuerpoPintado marcas={r.marcas} className="h-24 w-12 shrink-0" />
                  <div className="flex-1 text-sm">
                    <p className="flex flex-wrap items-center gap-1.5">
                      <b className="font-medium">{nombreEmocion(r.emocion)}</b>
                      {coloresUsados(r.marcas).map((c) => <span key={c} className="inline-flex items-center gap-1">· <span className="h-3 w-3 rounded-full" style={{ background: `var(${tintaDe(c)})` }} aria-hidden />{nombreColor(c)}</span>)}
                    </p>
                    <p className="text-muted-foreground">{r.sensaciones.join(", ")} · Intensidad {r.intensidad}</p>
                  </div>
                  <button aria-label={`Editar ${nombreEmocion(r.emocion)}`} title="Editar" onClick={() => editar(r)} className={`${btnGhost} px-3 py-2`}><Pencil className="h-4 w-4" /></button>
                  <button aria-label={`Eliminar ${nombreEmocion(r.emocion)}`} title="Eliminar" onClick={() => eliminar(r.id)} className={`${btnGhost} px-3 py-2`}><Trash2 className="h-4 w-4" /></button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="md:col-span-2">
          <h3 className="text-lg">Preguntas de apoyo</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">{preguntas[edad].map((p) => <li key={p} className="rounded-xl bg-muted px-3 py-2 text-sm">{p}</li>)}</ul>
          <button onClick={() => { setRegistros([]); limpiar(); }} disabled={registros.length === 0 && !emocion && marcas.length === 0 && sens.length === 0} className={`${btnGhost} mt-4 disabled:opacity-40`}><RotateCcw className="h-4 w-4" />Comenzar de nuevo</button>
        </Card>
      </div>
    </div>
  );
}
