import { useId, useRef, useState } from "react";
import { Pencil, RotateCcw, Trash2 } from "lucide-react";
import { Card, btn, btnGhost } from "@/components/app/ui";
import { emociones, nivelIntensidad, type Edad, type EmocionId } from "@/lib/emociones";
import { colorPorZona, colores, faltantes, nombreZona, sensaciones, sensacionesLista, textoZonas, zonas, type ColorId, type Registro } from "@/lib/mapaCorporal";

const preguntas: Record<Edad, string[]> = {
  ninos: ["¿Dónde sientes esta emoción?", "¿Cómo se siente en esa parte del cuerpo?", "¿Qué tan grande es?", "¿Qué necesitas ahora?"],
  adolescentes: ["¿Dónde sientes esta emoción?", "¿Cómo se siente en esa parte del cuerpo?", "¿Qué tan intensa es?", "¿Qué crees que necesitas en este momento?"],
};
const etiquetaNivel = { baja: "Intensidad baja", moderada: "Intensidad moderada", alta: "Intensidad alta" };
const colorNivel = { baja: "var(--semaforo-verde)", moderada: "var(--semaforo-amarillo)", alta: "var(--semaforo-rojo)" };
const tintaDe = (id: ColorId) => colores.find((c) => c.id === id)!.tinta;
const nombreEmocion = (id: EmocionId) => emociones.find((e) => e.id === id)!.nombre;
const chip = (activo: boolean) => `rounded-full px-3 py-1.5 text-sm transition ${activo ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`;

export function MapaCorporal({ edad }: { edad: Edad }) {
  const clip = useId();
  const contador = useRef(0);
  const [emocion, setEmocion] = useState<EmocionId | null>(null);
  const [color, setColor] = useState<ColorId | null>(null);
  const [sens, setSens] = useState<string | null>(null);
  const [otra, setOtra] = useState(false);
  const [otraTxt, setOtraTxt] = useState("");
  const [zs, setZs] = useState<string[]>([]);
  const [intensidad, setIntensidad] = useState(5);
  const [registros, setRegistros] = useState<Registro[]>([]);
  const [editando, setEditando] = useState<string | null>(null);

  const sensacion = otra ? otraTxt.trim() : (sens ?? "");
  const falta = faltantes({ emocion, color, sensacion, zonas: zs });
  const pintadas = colorPorZona(registros);
  const nivel = nivelIntensidad(intensidad);

  const limpiarFormulario = () => { setEmocion(null); setColor(null); setSens(null); setOtra(false); setOtraTxt(""); setZs([]); setIntensidad(5); setEditando(null); };
  const alternarZona = (id: string) => setZs((z) => (z.includes(id) ? z.filter((x) => x !== id) : [...z, id]));
  const guardar = () => {
    if (falta.length || !emocion || !color) return;
    const datos = { emocion, color, sensacion, zonas: zs, intensidad };
    if (editando) setRegistros((rs) => rs.map((r) => (r.id === editando ? { ...r, ...datos } : r)));
    else { contador.current += 1; setRegistros((rs) => [...rs, { id: `r${contador.current}`, ...datos }]); }
    limpiarFormulario();
  };
  const editar = (r: Registro) => {
    setEditando(r.id); setEmocion(r.emocion); setColor(r.color); setZs(r.zonas); setIntensidad(r.intensidad);
    if (sensacionesLista.includes(r.sensacion)) { setSens(r.sensacion); setOtra(false); setOtraTxt(""); } else { setSens(null); setOtra(true); setOtraTxt(r.sensacion); }
  };
  const eliminar = (id: string) => { setRegistros((rs) => rs.filter((r) => r.id !== id)); if (editando === id) limpiarFormulario(); };

  /** Apariencia de una zona: elegida ahora (borde verde y color de vista previa) o ya registrada (relleno con su color). */
  const aspecto = (id: string) => {
    const elegida = zs.includes(id);
    const reg = pintadas[id];
    return {
      fill: elegida ? (color ? `var(${tintaDe(color)})` : "var(--sage-soft)") : reg ? `var(${tintaDe(reg)})` : "var(--card)",
      fillOpacity: elegida ? 0.6 : reg ? 0.85 : 1,
      stroke: elegida ? "var(--primary)" : "var(--muted-foreground)",
      strokeOpacity: elegida ? 1 : 0.55,
      strokeWidth: elegida ? 4 : 2.5,
    };
  };
  type Aspecto = ReturnType<typeof aspecto>;
  /** Cada zona lleva una base opaca debajo para que las zonas vecinas no se transparenten. */
  const zona = (id: string, forma: (p: Aspecto | { fill: string; stroke: string }) => React.ReactNode) => (
    <g key={id} role="button" tabIndex={0} aria-pressed={zs.includes(id)} aria-label={nombreZona(id)} className="cursor-pointer outline-none focus-visible:opacity-80"
      onClick={() => alternarZona(id)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); alternarZona(id); } }}>
      <title>{nombreZona(id)}</title>
      {forma({ fill: "var(--card)", stroke: "none" })}
      {forma(aspecto(id))}
    </g>
  );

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
          <p className="text-sm font-medium">2. Elige un color</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {colores.map((c) => (
              <button key={c.id} aria-label={c.nombre} title={c.nombre} aria-pressed={color === c.id} onClick={() => setColor(c.id)} className={`h-9 w-9 rounded-full border-2 transition ${color === c.id ? "scale-110 border-foreground" : "border-border"}`} style={{ background: `var(${c.tinta})` }} />
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{color ? `Color: ${colores.find((c) => c.id === color)!.nombre}` : "Todavía no eliges un color."}</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm font-medium">3. ¿Cómo se siente?</p>
          <div className="mt-3 space-y-3">
            {sensaciones.map((g) => (
              <div key={g.grupo}>
                <p className="mb-1.5 text-xs uppercase tracking-wide text-muted-foreground">{g.grupo}</p>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((s) => <button key={s} aria-pressed={!otra && sens === s} onClick={() => { setSens(s); setOtra(false); }} className={chip(!otra && sens === s)}>{s}</button>)}
                </div>
              </div>
            ))}
            <div>
              <button aria-pressed={otra} onClick={() => { setOtra(true); setSens(null); }} className={chip(otra)}>Otra…</button>
              {otra && <input autoFocus value={otraTxt} onChange={(e) => setOtraTxt(e.target.value)} placeholder="Escribe cómo se siente" maxLength={40} className="mt-2 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm" />}
            </div>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr_auto]">
        <Card className="flex flex-col items-center p-4">
          <p className="mb-2 text-sm font-medium">4. ¿Dónde lo sientes? <span className="font-normal text-muted-foreground">Toca las partes del cuerpo.</span></p>
          <svg viewBox="0 0 200 390" className="h-[440px] w-full max-w-[260px] select-none sm:h-[520px]" role="group" aria-label="Figura humana para marcar dónde se siente la emoción">
            <defs><clipPath id={clip}><rect x="58" y="84" width="84" height="132" rx="30" /></clipPath></defs>
            {zona("pie-izq", (p) => <ellipse cx="76" cy="374" rx="22" ry="10" {...p} />)}
            {zona("pie-der", (p) => <ellipse cx="124" cy="374" rx="22" ry="10" {...p} />)}
            {zona("pierna-izq", (p) => <rect x="63" y="190" width="34" height="182" rx="17" {...p} />)}
            {zona("pierna-der", (p) => <rect x="103" y="190" width="34" height="182" rx="17" {...p} />)}
            {zona("brazo-izq", (p) => <rect x="30" y="92" width="26" height="128" rx="13" transform="rotate(9 43 92)" {...p} />)}
            {zona("brazo-der", (p) => <rect x="144" y="92" width="26" height="128" rx="13" transform="rotate(-9 157 92)" {...p} />)}
            {zona("pecho", (p) => <rect x="58" y="84" width="84" height="66" clipPath={`url(#${clip})`} {...p} />)}
            {zona("guata", (p) => <rect x="58" y="150" width="84" height="66" clipPath={`url(#${clip})`} {...p} />)}
            <rect x="58" y="84" width="84" height="132" rx="30" fill="none" stroke="var(--muted-foreground)" strokeOpacity="0.55" strokeWidth="2.5" pointerEvents="none" />
            <path d="M60 150H140" stroke="var(--muted-foreground)" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" pointerEvents="none" />
            {zona("cuello", (p) => <rect x="88" y="66" width="24" height="22" rx="8" {...p} />)}
            {zona("cabeza", (p) => <circle cx="100" cy="44" r="30" {...p} />)}
          </svg>
          <p className="mt-2 min-h-5 text-center text-sm">{zs.length ? <>Zonas: <b className="font-medium">{textoZonas(zs)}</b></> : <span className="text-muted-foreground">Aún no tocas ninguna parte.</span>}</p>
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
            {editando && <button onClick={limpiarFormulario} className={btnGhost}>Cancelar edición</button>}
            {falta.length > 0 && <p className="text-sm text-muted-foreground">Falta elegir: {falta.join(", ")}.</p>}
          </div>
        </Card>

        <Card className="md:col-span-2">
          <h3 className="text-lg">Registro</h3>
          {registros.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">Aún no hay registros. Cada emoción que agregues aparecerá aquí.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {registros.map((r) => (
                <li key={r.id} className={`flex items-start gap-3 rounded-xl p-3 ${editando === r.id ? "bg-sage-soft" : "bg-muted"}`}>
                  <span className="mt-1 h-4 w-4 shrink-0 rounded-full" style={{ background: `var(${tintaDe(r.color)})` }} aria-hidden />
                  <div className="flex-1 text-sm">
                    <p><b className="font-medium">{nombreEmocion(r.emocion)}</b> · {colores.find((c) => c.id === r.color)!.nombre}</p>
                    <p className="text-muted-foreground">{r.sensacion} · {textoZonas(r.zonas)} · Intensidad {r.intensidad}</p>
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
          <button onClick={() => { setRegistros([]); limpiarFormulario(); }} disabled={registros.length === 0 && !emocion && zs.length === 0} className={`${btnGhost} mt-4 disabled:opacity-40`}><RotateCcw className="h-4 w-4" />Comenzar de nuevo</button>
        </Card>
      </div>
    </div>
  );
}
