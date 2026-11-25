import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Shuffle } from "lucide-react";
import { Card, btn, btnGhost } from "@/components/app/ui";
import type { Edad } from "@/lib/emociones";

type Nivel = 1 | 2 | 3;
const cats: { nombre: string; preguntas: [string, Nivel][] }[] = [
  { nombre: "Gustos e intereses", preguntas: [["¿Cuál es tu comida favorita?", 1], ["¿Qué actividad podrías hacer durante horas sin aburrirte?", 1], ["¿Qué es algo que te hace reír mucho?", 1], ["¿Qué música, serie o libro te ha marcado y por qué?", 3]] },
  { nombre: "Personalidad", preguntas: [["Si fueras un animal, ¿cuál serías?", 1], ["¿Qué tres palabras te describen?", 2], ["¿En qué momento te sientes más tú?", 3], ["¿Qué es algo que te gustaría que los demás supieran de ti?", 3]] },
  { nombre: "Familia y amistades", preguntas: [["¿Con quién te gusta jugar o pasar tiempo?", 1], ["¿Qué te gusta hacer con tu familia?", 1], ["¿Qué hace que alguien sea un buen amigo o amiga?", 2], ["¿Con quién sientes que puedes ser tú sin filtros?", 3]] },
  { nombre: "Colegio", preguntas: [["¿Cuál es tu parte favorita del día en el colegio?", 1], ["¿Qué asignatura te gusta más?", 1], ["¿Qué es lo más difícil del colegio para ti?", 2], ["¿Cómo te llevas con la presión de las notas o las expectativas?", 3]] },
  { nombre: "Tiempo libre", preguntas: [["¿A qué te gusta jugar?", 1], ["¿Cómo sería tu fin de semana perfecto?", 2], ["Si pudieras aprender algo nuevo, ¿qué sería?", 2], ["¿Qué haces cuando necesitas desconectarte?", 3]] },
  { nombre: "Sueños y proyectos", preguntas: [["¿Qué te gustaría ser cuando seas grande?", 1], ["Si tuvieras un superpoder, ¿cuál elegirías?", 1], ["¿Qué te gustaría hacer si no tuvieras miedo de equivocarte?", 3], ["¿Cómo te imaginas en cinco años?", 3]] },
  { nombre: "Cosas que le preocupan", preguntas: [["¿Hay algo que te ponga nervioso o nerviosa?", 1], ["¿Qué haces cuando algo te preocupa?", 2], ["¿A quién le cuentas cuando algo te preocupa?", 2], ["¿Qué preocupación te gustaría dejar de cargar?", 3]] },
  { nombre: "Fortalezas", preguntas: [["¿Qué es algo que te sale muy bien?", 1], ["¿Qué es algo que te resulta fácil?", 1], ["¿Qué es algo que te gustaría mejorar?", 2], ["¿Qué es lo que más valoras de ti?", 3]] },
];
const maxNivel: Record<Edad, Nivel> = { infantil: 1, mayores: 2, adolescentes: 3 };
const nombresNivel = ["", "Ligera", "Media", "Profunda"];
type Carta = { cat: string; texto: string; nivel: Nivel };

export function Conocernos({ edad }: { edad: Edad }) {
  const [cat, setCat] = useState<string>("Todas");
  const [hist, setHist] = useState<Carta[]>([]);
  const [pos, setPos] = useState(-1);
  const todas = useMemo(() => cats.flatMap((c) => c.preguntas.filter(([, n]) => n <= maxNivel[edad]).map(([texto, nivel]) => ({ cat: c.nombre, texto, nivel }))), [edad]);
  const sacar = (categoria: string) => {
    const pool = todas.filter((c) => categoria === "Todas" || c.cat === categoria);
    const usadas = new Set(hist.map((h) => h.texto));
    const libres = pool.filter((c) => !usadas.has(c.texto));
    const fuente = libres.length ? libres : pool;
    const carta = fuente[Math.floor(Math.random() * fuente.length)];
    if (!carta) return;
    const h = [...hist.slice(0, pos + 1), carta]; setHist(h); setPos(h.length - 1);
  };
  const actual = hist[pos];
  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <Card className="p-4">
        <p className="mb-2 px-2 text-sm font-medium">Categoría</p>
        <div className="flex flex-wrap gap-2 lg:flex-col">
          {["Todas", ...cats.map((c) => c.nombre)].map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-left text-sm transition lg:rounded-xl ${cat === c ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-secondary"}`}>{c}</button>
          ))}
        </div>
      </Card>
      <div className="flex flex-col items-center">
        <div key={pos} className={`flex aspect-[4/3] w-full max-w-lg animate-in fade-in zoom-in-95 flex-col justify-between rounded-3xl p-8 shadow-soft ${actual ? (edad === "adolescentes" ? "bg-card border border-border" : "bg-sand") : "bg-primary text-primary-foreground"}`}>
          {actual ? <>
            <div className="flex items-center justify-between text-xs uppercase tracking-wide text-muted-foreground"><span>{actual.cat}</span><span>{nombresNivel[actual.nivel]}</span></div>
            <p className="font-display text-2xl leading-snug sm:text-3xl">{actual.texto}</p>
            <span className="text-xs text-muted-foreground">Carta {pos + 1} de {hist.length}</span>
          </> : <>
            <span className="font-display text-3xl">Raíz</span>
            <p className="font-display text-2xl">Cartas para conocernos</p>
            <span className="text-sm opacity-80">Saca una carta para empezar</span>
          </>}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => setPos(pos - 1)} disabled={pos <= 0} className={`${btnGhost} disabled:opacity-40`}><ChevronLeft className="h-4 w-4" />Anterior</button>
          <button onClick={() => (pos < hist.length - 1 ? setPos(pos + 1) : sacar(cat))} className={btn}>Siguiente<ChevronRight className="h-4 w-4" /></button>
          <button onClick={() => sacar("Todas")} className={btnGhost}><Shuffle className="h-4 w-4" />Carta al azar</button>
        </div>
      </div>
    </div>
  );
}
