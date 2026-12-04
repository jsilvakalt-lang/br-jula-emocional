import { useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Card, btnGhost } from "@/components/app/ui";
import { EmotionFace } from "@/components/app/EmotionFace";
import { emociones, paleta, preguntasExplorar, type Edad, type Emocion } from "@/lib/emociones";
import { useSala } from "@/lib/sala-estado";

export function Tarjetas({ rol, edad }: { rol: string; edad: Edad }) {
  const { colores, setColor } = useSala();
  const [sel, setSel] = useState<Emocion | null>(null);
  const [q, setQ] = useState(0);
  const [vistas, setVistas] = useState<{ e: string; quien: string }[]>([]);
  const sobrio = edad === "adolescentes";
  const preguntas = preguntasExplorar[edad];
  const abrir = (e: Emocion) => { setSel(e); setQ(0); setVistas((v) => [...v, { e: e.nombre, quien: rol }]); };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
      {sel ? (
        <Card className="animate-in fade-in zoom-in-95 duration-300 p-0 overflow-hidden">
          <div className="flex flex-col items-center gap-3 p-8" style={{ background: `var(${colores[sel.id]})`, opacity: 0.95 }}>
            <span className="rounded-full bg-card/70 p-3"><EmotionFace id={sel.id} sobrio={sobrio} className="h-32 w-32 sm:h-40 sm:w-40" /></span>
            <h2 className="text-3xl">{sel.nombre}</h2>
          </div>
          <div className="space-y-6 p-6 sm:p-8">
            <section>
              <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">¿Qué significa?</h3>
              <p className="mt-2 text-lg leading-relaxed">{sel.definicion}</p>
              <p className="mt-2 text-xs text-muted-foreground">Es una idea orientativa: cada persona puede sentirla de una manera distinta.</p>
            </section>
            <section className="rounded-xl border border-border bg-sage-soft p-4">
              <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Un mensaje de {sel.nombre.toLowerCase()}</h3>
              <p className="mt-2 font-display text-lg leading-relaxed">{sel.mensaje}</p>
            </section>
            <section>
              <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Preguntas para explorar · {q + 1}/{preguntas.length}</h3>
              <p key={q} className="mt-3 min-h-16 animate-in fade-in slide-in-from-right-2 rounded-xl bg-muted p-4 font-display text-xl">{preguntas[q]}</p>
              <div className="mt-3 flex items-center gap-2">
                <button aria-label="Pregunta anterior" disabled={q === 0} onClick={() => setQ(q - 1)} className={`${btnGhost} px-3 disabled:opacity-40`}><ChevronLeft className="h-4 w-4" /></button>
                <div className="flex gap-1.5">{preguntas.map((_, i) => <button key={i} aria-label={`Pregunta ${i + 1}`} onClick={() => setQ(i)} className={`h-2.5 rounded-full transition-all ${i === q ? "w-6 bg-primary" : "w-2.5 bg-border"}`} />)}</div>
                <button aria-label="Pregunta siguiente" disabled={q === preguntas.length - 1} onClick={() => setQ(q + 1)} className={`${btnGhost} px-3 disabled:opacity-40`}><ChevronRight className="h-4 w-4" /></button>
              </div>
            </section>
            <section>
              <h3 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Elige el color de esta emoción</h3>
              <p className="mt-1 text-xs text-muted-foreground">Se usará también en el mapa corporal y se guarda mientras la sala esté abierta.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {paleta.map((c) => <button key={c.token} aria-label={`Color ${c.nombre} para ${sel.nombre}`} title={c.nombre} onClick={() => setColor(sel.id, c.token)} className={`h-9 w-9 rounded-full border-2 transition hover:scale-110 ${colores[sel.id] === c.token ? "border-foreground" : "border-border"}`} style={{ background: `var(${c.token})` }} />)}
              </div>
            </section>
            <button onClick={() => setSel(null)} className={btnGhost}><ArrowLeft className="h-4 w-4" />Volver a las tarjetas</button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {emociones.map((e) => (
            <button key={e.id} onClick={() => abrir(e)} className={`group flex flex-col items-center justify-center rounded-2xl p-4 shadow-soft transition hover:-translate-y-1 sm:p-6 ${sobrio ? "bg-card border border-border" : ""}`} style={sobrio ? undefined : { background: `var(${colores[e.id]})` }}>
              <span className="rounded-full bg-card/70 p-2"><EmotionFace id={e.id} sobrio={sobrio} className="h-20 w-20 transition group-hover:scale-105 sm:h-24 sm:w-24" /></span>
              <span className="mt-3 flex items-center gap-2 font-display text-lg">
                {sobrio && <span className="h-3 w-3 rounded-full" style={{ background: `var(${colores[e.id]})` }} />}
                {e.nombre}
              </span>
            </button>
          ))}
        </div>
      )}
      <Card>
        <h3 className="text-lg">Tarjetas abiertas</h3>
        {vistas.length === 0 ? <p className="mt-3 text-sm text-muted-foreground">Toca una tarjeta para ampliarla.</p> : (
          <ul className="mt-3 space-y-2">{vistas.map((x, i) => <li key={i} className="rounded-xl bg-muted px-3 py-2 text-sm"><b className="font-medium">{x.e}</b> · {x.quien}</li>)}</ul>
        )}
        {vistas.length > 0 && <button onClick={() => setVistas([])} className={`${btnGhost} mt-4`}>Reiniciar</button>}
      </Card>
    </div>
  );
}
