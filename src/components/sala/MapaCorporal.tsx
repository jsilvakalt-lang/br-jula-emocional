import { useRef, useState } from "react";
import { Eraser, Paintbrush, Pencil, RotateCcw, Trash2, Undo2, X } from "lucide-react";
import { Card, btn, btnGhost } from "@/components/app/ui";
import { EmotionFace } from "@/components/app/EmotionFace";
import { emociones, nivelIntensidad, paleta, type Edad, type EmocionId } from "@/lib/emociones";
import { nombreZona, sensaciones, silueta, zonas, type Forma } from "@/lib/cuerpo";
import { useSala } from "@/lib/sala-estado";

type Registro = { id: string; zonas: string[]; emocion: EmocionId; sensaciones: string[]; otra: string; intensidad: number };
type Marca = { emocion: EmocionId; tinta: string; grosor: number; pts: [number, number][] };

const opacidadNivel = { baja: 0.4, moderada: 0.6, alta: 0.85 } as const;
const etiquetaNivel = { baja: "Intensidad baja", moderada: "Intensidad moderada", alta: "Intensidad alta" } as const;
const colorNivel = { baja: "var(--semaforo-verde)", moderada: "var(--semaforo-amarillo)", alta: "var(--semaforo-rojo)" } as const;
const preguntas: Record<Edad, string[]> = {
  ninos: ["¿Dónde sientes esta emoción?", "¿Cómo se siente en esa parte del cuerpo?", "¿Qué tan grande es?", "¿Qué necesitas ahora?"],
  adolescentes: ["¿Dónde sientes esta emoción?", "¿Cómo se siente en esa parte del cuerpo?", "¿Qué tan intensa es?", "¿Qué crees que necesitas en este momento?"],
};

type DibujoProps = {
  className?: string | undefined;
  fill?: string | undefined;
  fillOpacity?: number | undefined;
  stroke?: string | undefined;
  strokeWidth?: number | undefined;
  strokeDasharray?: string | undefined;
  onClick?: (() => void) | undefined;
  onKeyDown?: ((e: React.KeyboardEvent<SVGElement>) => void) | undefined;
  tabIndex?: number | undefined;
  role?: "button" | undefined;
  ariaLabel?: string | undefined;
};

function Dibujo({ f, ariaLabel, ...p }: { f: Forma } & DibujoProps) {
  if (f.tipo === "circulo") return <circle cx={f.cx} cy={f.cy} r={f.r} aria-label={ariaLabel} {...p} />;
  if (f.tipo === "elipse") return <ellipse cx={f.cx} cy={f.cy} rx={f.rx} ry={f.ry} aria-label={ariaLabel} {...p} />;
  return <rect x={f.x} y={f.y} width={f.w} height={f.h} rx={f.rx} {...(f.rot ? { transform: f.rot } : {})} aria-label={ariaLabel} {...p} />;
}

const Silueta = ({ fill, stroke, strokeWidth, strokeOpacity }: { fill?: string; stroke?: string | undefined; strokeWidth?: number; strokeOpacity?: number }) => (
  <g fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeOpacity={strokeOpacity}>
    {silueta.map((f, i) => <Dibujo key={i} f={f} />)}
  </g>
);

export function MapaCorporal({ edad }: { edad: Edad }) {
  const { colorDe, setColor, colores, restablecerColores, hayColoresDistintos } = useSala();
  const svg = useRef<SVGSVGElement>(null);
  const clip = useRef(`cuerpo-${Math.random().toString(36).slice(2)}`);
  const contador = useRef(0);
  const actual = useRef<Marca | null>(null);

  const [modo, setModo] = useState<"zonas" | "pincel">("zonas");
  const [emocion, setEmocion] = useState<EmocionId>("ansiedad");
  const [registros, setRegistros] = useState<Registro[]>([]);
  const [sel, setSel] = useState<string[]>([]);
  const [sens, setSens] = useState<string[]>([]);
  const [otra, setOtra] = useState("");
  const [intensidad, setIntensidad] = useState(5);
  const [editando, setEditando] = useState<string | null>(null);

  const [marcas, setMarcas] = useState<Marca[]>([]);
  const [grosor, setGrosor] = useState(14);
  const [pintando, setPintando] = useState<"pintar" | "borrar">("pintar");
  const [, refrescar] = useState(0);

  const emo = emociones.find((e) => e.id === emocion)!;
  const nivel = nivelIntensidad(intensidad);
  const necesitaOtra = sens.includes("Otra sensación");
  const puedeGuardar = sel.length > 0 && (!necesitaOtra || otra.trim().length > 0);

  const ultimoEn = (id: string) => [...registros].reverse().find((r) => r.zonas.includes(id));
  const vecesEn = (id: string) => registros.filter((r) => r.zonas.includes(id)).length;

  const limpiarFormulario = () => { setSel([]); setSens([]); setOtra(""); setIntensidad(5); setEditando(null); };
  const alternarZona = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const alternarSens = (s: string) => setSens((v) => (v.includes(s) ? v.filter((x) => x !== s) : [...v, s]));

  const guardar = () => {
    if (!puedeGuardar) return;
    const r: Registro = { id: editando ?? `r${++contador.current}`, zonas: sel, emocion, sensaciones: sens, otra: otra.trim(), intensidad };
    setRegistros((rs) => (editando ? rs.map((x) => (x.id === editando ? r : x)) : [...rs, r]));
    limpiarFormulario();
  };
  const editar = (r: Registro) => {
    setEmocion(r.emocion); setSel(r.zonas); setSens(r.sensaciones); setOtra(r.otra); setIntensidad(r.intensidad); setEditando(r.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const eliminar = (id: string) => {
    setRegistros((rs) => rs.filter((r) => r.id !== id));
    if (editando === id) limpiarFormulario();
  };
  const empezarDeNuevo = () => { setRegistros([]); setMarcas([]); limpiarFormulario(); };

  // --- pincel ---
  const punto = (e: React.PointerEvent): [number, number] => {
    const s = svg.current!; const p = s.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const r = p.matrixTransform(s.getScreenCTM()!.inverse()); return [r.x, r.y];
  };
  const borrarEn = ([x, y]: [number, number]) => setMarcas((ms) => ms.filter((m) => !m.pts.some(([a, b]) => Math.hypot(a - x, b - y) < m.grosor / 2 + 8)));
  const down = (e: React.PointerEvent) => {
    svg.current!.setPointerCapture(e.pointerId); const p = punto(e);
    if (pintando === "borrar") { borrarEn(p); actual.current = { emocion, tinta: colorDe(emocion), grosor: 0, pts: [] }; return; }
    actual.current = { emocion, tinta: colorDe(emocion), grosor, pts: [p] }; refrescar((n) => n + 1);
  };
  const move = (e: React.PointerEvent) => {
    const m = actual.current; if (!m) return; const p = punto(e);
    if (pintando === "borrar") return borrarEn(p);
    const u = m.pts[m.pts.length - 1]!; if (Math.hypot(u[0] - p[0], u[1] - p[1]) > 2) { m.pts.push(p); refrescar((n) => n + 1); }
  };
  const up = () => { const m = actual.current; actual.current = null; if (m && m.pts.length) setMarcas((ms) => [...ms, m]); };
  const todas = actual.current && actual.current.pts.length ? [...marcas, actual.current] : marcas;

  const elegirEmocion = (id: EmocionId) => setEmocion(id);

  return (
    <div className="space-y-5">
      <div className="inline-flex rounded-full bg-muted p-1 text-sm" role="group" aria-label="Forma de marcar el cuerpo">
        <button onClick={() => setModo("zonas")} className={`rounded-full px-4 py-1.5 transition ${modo === "zonas" ? "bg-card font-medium shadow-soft" : ""}`}>Por zonas del cuerpo</button>
        <button onClick={() => setModo("pincel")} className={`rounded-full px-4 py-1.5 transition ${modo === "pincel" ? "bg-card font-medium shadow-soft" : ""}`}>Con el pincel</button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[330px_1fr]">
        <div className="space-y-4">
          <Card className="p-4">
            <p className="text-sm font-medium">1. Elige una emoción</p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {emociones.map((e) => <button key={e.id} onClick={() => elegirEmocion(e.id)} className={`flex flex-col items-center rounded-xl p-2 text-[11px] transition ${emocion === e.id ? "ring-2 ring-foreground/40" : "hover:bg-muted"}`} style={emocion === e.id ? { background: `var(${colores[e.id]})`, opacity: 0.95 } : undefined}><EmotionFace id={e.id} sobrio={edad === "adolescentes"} className="h-9 w-9" />{e.nombre}</button>)}
            </div>
            <p className="mt-3 text-xs text-muted-foreground">El color de cada emoción lo eliges tú y se usa en toda la sala.</p>
          </Card>

          {modo === "zonas" ? (
            <>
              <Card className="p-4">
                <p className="text-sm font-medium">2. Toca las zonas de la figura</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {sel.length === 0 ? <p className="text-xs text-muted-foreground">Puedes marcar una o varias zonas a la vez.</p>
                    : sel.map((z) => <button key={z} onClick={() => alternarZona(z)} className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs"><X className="h-3 w-3" />{nombreZona(z)}</button>)}
                </div>
              </Card>

              <Card className="p-4">
                <p className="text-sm font-medium">3. ¿Qué sensación sientes ahí?</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {sensaciones.map((s) => <button key={s} onClick={() => alternarSens(s)} className={`rounded-full px-3 py-1.5 text-xs transition ${sens.includes(s) ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-border"}`}>{s}</button>)}
                </div>
                {necesitaOtra && <input value={otra} onChange={(e) => setOtra(e.target.value)} placeholder="¿Cómo se llama o cómo es esa sensación?" className="mt-3 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />}
              </Card>

              <Card className="p-4">
                <p className="text-sm font-medium">4. ¿Qué tan intensa es?</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((v) => <button key={v} onClick={() => setIntensidad(v)} aria-label={`Intensidad ${v}`} className={`h-8 w-8 rounded-lg text-xs transition ${v <= intensidad ? "font-medium text-foreground" : "bg-muted text-muted-foreground"}`} style={v <= intensidad ? { background: colorNivel[nivelIntensidad(v)] } : undefined}>{v}</button>)}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{etiquetaNivel[nivel]}</p>
              </Card>

              <div className="flex flex-wrap gap-2">
                <button onClick={guardar} disabled={!puedeGuardar} className={`${btn} flex-1 disabled:cursor-not-allowed disabled:opacity-40`}>{editando ? "Actualizar registro" : "Guardar registro"}</button>
                {editando && <button onClick={limpiarFormulario} className={btnGhost}><X className="h-4 w-4" />Cancelar</button>}
              </div>
            </>
          ) : (
            <>
              <Card className="p-4">
                <p className="text-sm font-medium">2. Marca en la figura con el color de {emo.nombre}</p>
                <label className="mt-3 flex items-center gap-2 text-xs">Tamaño<input type="range" min={6} max={30} value={grosor} onChange={(e) => setGrosor(+e.target.value)} className="flex-1 accent-primary" /></label>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button onClick={() => setPintando("pintar")} className={`${btnGhost} px-3 ${pintando === "pintar" ? "bg-sage-soft" : ""}`}><Paintbrush className="h-4 w-4" />Marcar</button>
                  <button onClick={() => setPintando("borrar")} className={`${btnGhost} px-3 ${pintando === "borrar" ? "bg-sage-soft" : ""}`}><Eraser className="h-4 w-4" />Borrar</button>
                  <button aria-label="Deshacer última marca" disabled={!marcas.length} onClick={() => setMarcas(marcas.slice(0, -1))} className={`${btnGhost} px-3 disabled:opacity-40`}><Undo2 className="h-4 w-4" /></button>
                </div>
              </Card>
              <Card className="p-4">
                <p className="text-sm font-medium">3. ¿Qué tan intensa es?</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((v) => <button key={v} onClick={() => setIntensidad(v)} aria-label={`Intensidad ${v}`} className={`h-8 w-8 rounded-lg text-xs transition ${v <= intensidad ? "font-medium text-foreground" : "bg-muted text-muted-foreground"}`} style={v <= intensidad ? { background: colorNivel[nivelIntensidad(v)] } : undefined}>{v}</button>)}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{etiquetaNivel[nivel]}</p>
              </Card>
            </>
          )}
        </div>

        <div className="space-y-4">
          <Card className="flex flex-col items-center p-4">
            <p className="mb-2 text-sm text-muted-foreground">
              {modo === "pincel"
                ? (pintando === "borrar" ? "Toca una marca para borrarla" : <>Marcando <b className="font-medium text-foreground">{emo.nombre}</b></>)
                : (editando ? "Estás editando un registro: cambia lo que quieras y actualiza." : "Toca una parte del cuerpo para elegirla")}
            </p>
            <svg ref={svg} viewBox="0 0 200 390"
              onPointerDown={modo === "pincel" ? down : undefined} onPointerMove={modo === "pincel" ? move : undefined} onPointerUp={modo === "pincel" ? up : undefined} onPointerCancel={modo === "pincel" ? up : undefined}
              className={`h-[440px] w-full max-w-[280px] touch-none select-none sm:h-[520px] ${modo === "pincel" ? (pintando === "borrar" ? "cursor-pointer" : "cursor-crosshair") : ""}`}
              role="img" aria-label="Figura humana para marcar emociones">
              <defs><clipPath id={clip.current}>{silueta.map((f, i) => <Dibujo key={i} f={f} />)}</clipPath></defs>
              <Silueta fill="var(--border)" stroke="var(--muted-foreground)" strokeWidth={5} strokeOpacity={0.5} />
              <Silueta fill="var(--card)" />
              {modo === "zonas" && zonas.map((z) => {
                const r = ultimoEn(z.id);
                const activa = sel.includes(z.id);
                return (
                  <Dibujo key={z.id} f={z.forma} role="button" tabIndex={0} ariaLabel={z.nombre}
                    onClick={() => alternarZona(z.id)}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alternarZona(z.id); } }}
                    className="cursor-pointer transition-opacity hover:opacity-70"
                    fill={r ? `var(${colorDe(r.emocion)})` : "transparent"}
                    fillOpacity={r ? opacidadNivel[nivelIntensidad(r.intensidad)] : 0}
                    stroke={activa ? "var(--primary)" : "var(--muted-foreground)"}
                    strokeWidth={activa ? 2.5 : 0.8}
                    strokeDasharray={activa ? "5 4" : undefined} />
                );
              })}
              {modo === "pincel" && (
                <g clipPath={`url(#${clip.current})`} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.8">
                  {todas.map((m, i) => m.pts.length === 1
                    ? <circle key={i} cx={m.pts[0]![0]} cy={m.pts[0]![1]} r={m.grosor / 2} fill={`var(${m.tinta})`} />
                    : <polyline key={i} points={m.pts.map((p) => p.join(",")).join(" ")} stroke={`var(${m.tinta})`} strokeWidth={m.grosor} />)}
                </g>
              )}
              {modo === "zonas" && zonas.filter((z) => vecesEn(z.id) > 1).map((z) => (
                <g key={`n-${z.id}`} pointerEvents="none">
                  <circle cx={z.centro[0]} cy={z.centro[1]} r="9" fill="var(--card)" stroke="var(--border)" />
                  <text x={z.centro[0]} y={z.centro[1] + 3.5} textAnchor="middle" fontSize="10" fill="var(--foreground)">{vecesEn(z.id)}</text>
                </g>
              ))}
            </svg>
            {modo === "zonas" && registros.length > 0 && (
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {emociones.filter((e) => registros.some((r) => r.emocion === e.id)).map((e) => <span key={e.id} className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs"><span className="h-3 w-3 rounded-full" style={{ background: `var(${colorDe(e.id)})` }} />{e.nombre}</span>)}
              </div>
            )}
          </Card>

          {modo === "zonas" && (
            <Card>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg">Registros de esta sesión</h3>
                {registros.length > 0 && <button onClick={empezarDeNuevo} className={`${btnGhost} px-3 py-1.5 text-xs`}><RotateCcw className="h-3.5 w-3.5" />Comenzar de nuevo</button>}
              </div>
              {registros.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">Aún no hay registros. Elige una emoción, toca una zona del cuerpo y guarda.</p> : (
                <ul className="mt-3 space-y-2">
                  {registros.map((r, i) => {
                    const e = emociones.find((x) => x.id === r.emocion)!;
                    const texto = r.sensaciones.map((s) => (s === "Otra sensación" && r.otra ? r.otra : s)).join(" · ");
                    return (
                      <li key={r.id} className={`rounded-xl px-3 py-2 text-sm ${editando === r.id ? "bg-sage-soft ring-1 ring-primary" : "bg-muted"}`}>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="flex items-center gap-2 font-medium"><span className="h-3 w-3 shrink-0 rounded-full" style={{ background: `var(${colorDe(r.emocion)})` }} />{i + 1}. {e.nombre} · {etiquetaNivel[nivelIntensidad(r.intensidad)]}</p>
                            <p className="mt-1 text-xs text-muted-foreground">{r.zonas.map(nombreZona).join(", ")}</p>
                            {texto && <p className="text-xs text-muted-foreground">{texto}</p>}
                          </div>
                          <div className="flex shrink-0 gap-1">
                            <button onClick={() => editar(r)} aria-label={`Editar registro ${i + 1}`} className="rounded-full p-2 hover:bg-card"><Pencil className="h-4 w-4" /></button>
                            <button onClick={() => eliminar(r.id)} aria-label={`Eliminar registro ${i + 1}`} className="rounded-full p-2 hover:bg-card"><Trash2 className="h-4 w-4" /></button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Card>
          )}

          <Card>
            <h3 className="text-lg">Preguntas de apoyo</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">{preguntas[edad].map((p) => <li key={p} className="rounded-xl bg-muted px-3 py-2 text-sm">{p}</li>)}</ul>
            {modo === "pincel" && <button onClick={empezarDeNuevo} className={`${btnGhost} mt-4`}><RotateCcw className="h-4 w-4" />Comenzar de nuevo</button>}
          </Card>
        </div>
      </div>

      <Card className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium">Color de cada emoción</p>
            <p className="text-xs text-muted-foreground">Se guarda durante toda la sala y se usa en las tarjetas y en el mapa corporal.</p>
          </div>
          {hayColoresDistintos && <button onClick={restablecerColores} className={`${btnGhost} px-3 py-1.5 text-xs`}>Volver a los colores por defecto</button>}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {emociones.map((e) => <label key={e.id} className="flex items-center gap-2 rounded-full bg-muted py-1 pl-3 pr-1 text-xs">
            <span className="h-3 w-3 rounded-full" style={{ background: `var(${colores[e.id]})` }} />
            {e.nombre}
            <select value={colores[e.id]} onChange={(ev) => setColor(e.id, ev.target.value)} aria-label={`Color de ${e.nombre}`} className="rounded-full border border-border bg-card px-2 py-1 text-xs">
              {paleta.map((c) => <option key={c.token} value={c.token}>{c.nombre}</option>)}
            </select>
          </label>)}
        </div>
      </Card>
    </div>
  );
}
