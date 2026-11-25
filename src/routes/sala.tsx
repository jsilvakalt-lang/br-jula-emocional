import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Brush, Dices, Eraser, Heart, Puzzle } from "lucide-react";
import { Card, PrototypeNotice, btn, btnGhost } from "@/components/app/ui";
import { emociones } from "@/lib/mock";

export const Route = createFileRoute("/sala")({
  head: () => ({ meta: [
    { title: "Sala interactiva · Raíz" },
    { name: "description", content: "Pizarra, tarjetas de emociones, ruleta y juegos para la sesión." },
    { property: "og:title", content: "Sala interactiva · Raíz" },
    { property: "og:description", content: "Pizarra, tarjetas de emociones, ruleta y juegos para la sesión." },
  ] }),
  component: Sala,
});

const tabs = [
  { id: "pizarra", label: "Pizarra", icon: Brush },
  { id: "tarjetas", label: "Emociones", icon: Heart },
  { id: "ruleta", label: "Ruleta", icon: Dices },
  { id: "juego", label: "Memoria", icon: Puzzle },
] as const;
type Tab = (typeof tabs)[number]["id"];

function Sala() {
  const [tab, setTab] = useState<Tab>("pizarra");
  const [rol, setRol] = useState<"Psicóloga" | "Paciente">("Psicóloga");
  return (
    <main className="mx-auto max-w-6xl px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link to="/psicologa" className="font-display text-2xl">Raíz</Link>
          <span className="text-sm text-muted-foreground">Sala con Tomás R.</span>
        </div>
        <div className="inline-flex rounded-full bg-muted p-1 text-sm">
          <span className="px-3 py-2 text-muted-foreground">Interactuar como:</span>
          {(["Psicóloga", "Paciente"] as const).map((r) => (
            <button key={r} onClick={() => setRol(r)} className={`rounded-full px-4 py-2 transition ${rol === r ? "bg-card font-medium shadow-soft" : ""}`}>{r}</button>
          ))}
        </div>
      </div>
      <div className="mt-6 flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm transition ${tab === t.id ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"}`}><t.icon className="h-4 w-4" />{t.label}</button>
        ))}
      </div>
      <div className="mt-6">
        {tab === "pizarra" && <Pizarra rol={rol} />}
        {tab === "tarjetas" && <Tarjetas rol={rol} />}
        {tab === "ruleta" && <Ruleta rol={rol} />}
        {tab === "juego" && <Memoria />}
      </div>
      <div className="mt-6"><PrototypeNotice text="Vista de demostración en un solo dispositivo: aún no hay conexión en tiempo real entre psicóloga y paciente." /></div>
    </main>
  );
}

const colores = ["var(--foreground)", "var(--primary)", "var(--accent)", "var(--muted-foreground)"];

function Pizarra({ rol }: { rol: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const dibujando = useRef(false);
  const [color, setColor] = useState(colores[0]!);
  const [goma, setGoma] = useState(false);
  useEffect(() => {
    const c = ref.current!; const r = c.getBoundingClientRect();
    c.width = r.width; c.height = r.height;
  }, []);
  const pos = (e: React.PointerEvent) => { const r = ref.current!.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] as const; };
  const start = (e: React.PointerEvent) => {
    dibujando.current = true; const ctx = ref.current!.getContext("2d")!; const [x, y] = pos(e);
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.strokeStyle = goma ? getComputedStyle(ref.current!).backgroundColor : getComputedStyle(document.documentElement).getPropertyValue(color.slice(4, -1)) || color;
    ctx.lineWidth = goma ? 24 : rol === "Paciente" ? 5 : 3; ctx.lineCap = "round";
  };
  const move = (e: React.PointerEvent) => { if (!dibujando.current) return; const ctx = ref.current!.getContext("2d")!; const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); };
  const limpiar = () => { const c = ref.current!; c.getContext("2d")!.clearRect(0, 0, c.width, c.height); };
  return (
    <Card className="p-4">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        {colores.map((c) => <button key={c} aria-label="Color" onClick={() => { setColor(c); setGoma(false); }} className={`h-8 w-8 rounded-full border-2 ${color === c && !goma ? "border-foreground" : "border-transparent"}`} style={{ background: c }} />)}
        <button onClick={() => setGoma(!goma)} className={goma ? btn : btnGhost}><Eraser className="h-4 w-4" />Borrador</button>
        <button onClick={limpiar} className={btnGhost}>Limpiar</button>
        <span className="ml-auto text-xs text-muted-foreground">Dibujando como {rol}</span>
      </div>
      <canvas ref={ref} onPointerDown={start} onPointerMove={move} onPointerUp={() => (dibujando.current = false)} onPointerLeave={() => (dibujando.current = false)}
        className="h-[460px] w-full touch-none rounded-xl bg-background" />
    </Card>
  );
}

function Tarjetas({ rol }: { rol: string }) {
  const [elegidas, setElegidas] = useState<{ e: string; quien: string }[]>([]);
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {emociones.map((e) => (
          <button key={e.nombre} onClick={() => setElegidas([...elegidas, { e: e.nombre, quien: rol }])} className={`flex aspect-[3/4] flex-col items-center justify-center rounded-2xl ${e.tono} shadow-soft transition hover:-translate-y-1`}>
            <span className="text-4xl">{e.emoji}</span><span className="mt-3 font-display text-lg">{e.nombre}</span>
          </button>
        ))}
      </div>
      <Card>
        <h3 className="text-lg">Tarjetas elegidas</h3>
        {elegidas.length === 0 ? <p className="mt-3 text-sm text-muted-foreground">Toca una tarjeta para compartirla.</p> : (
          <ul className="mt-3 space-y-2">{elegidas.map((x, i) => <li key={i} className="rounded-xl bg-muted px-3 py-2 text-sm"><b className="font-medium">{x.e}</b> · {x.quien}</li>)}</ul>
        )}
        {elegidas.length > 0 && <button onClick={() => setElegidas([])} className={`${btnGhost} mt-4`}>Reiniciar</button>}
      </Card>
    </div>
  );
}

function Ruleta({ rol }: { rol: string }) {
  const [giro, setGiro] = useState(0);
  const [resultado, setResultado] = useState<string | null>(null);
  const n = emociones.length; const paso = 360 / n;
  const tonos = ["var(--sand)", "var(--sage-soft)", "var(--clay-soft)", "var(--secondary)"];
  const fondo = `conic-gradient(${emociones.map((_, i) => `${tonos[i % 4]} ${i * paso}deg ${(i + 1) * paso}deg`).join(",")})`;
  const girar = () => {
    const nuevo = giro + 1440 + Math.random() * 360; setGiro(nuevo); setResultado(null);
    setTimeout(() => { const ang = (360 - (nuevo % 360)) % 360; setResultado(emociones[Math.floor(ang / paso)]!.nombre); }, 3200);
  };
  return (
    <Card className="flex flex-col items-center py-10">
      <div className="relative">
        <div className="absolute -top-3 left-1/2 z-10 h-0 w-0 -translate-x-1/2 border-x-[12px] border-t-[20px] border-x-transparent border-t-foreground" />
        <div className="relative h-80 w-80 rounded-full border-4 border-card shadow-soft transition-transform duration-[3000ms] ease-out" style={{ background: fondo, transform: `rotate(${giro}deg)` }}>
          {emociones.map((e, i) => (
            <span key={e.nombre} className="absolute left-1/2 top-1/2 text-2xl" style={{ transform: `rotate(${i * paso + paso / 2}deg) translateY(-120px) rotate(-${i * paso + paso / 2}deg) translate(-50%,-50%)` }}>{e.emoji}</span>
          ))}
        </div>
      </div>
      <button onClick={girar} className={`${btn} mt-8`}>Girar ({rol})</button>
      <p className="mt-5 h-8 font-display text-2xl">{resultado && `Salió: ${resultado}. ¿Cuándo la sentiste?`}</p>
    </Card>
  );
}

function Memoria() {
  const crear = () => [...emociones.slice(0, 6), ...emociones.slice(0, 6)].map((e, i) => ({ ...e, k: i })).sort(() => Math.random() - 0.5);
  const [cartas, setCartas] = useState(() => emociones.slice(0, 6).flatMap((e, i) => [{ ...e, k: i }, { ...e, k: i + 6 }]));
  const [abiertas, setAbiertas] = useState<number[]>([]);
  const [listas, setListas] = useState<string[]>([]);
  useEffect(() => { setCartas(crear()); }, []);
  const tocar = (i: number) => {
    if (abiertas.length === 2 || abiertas.includes(i) || listas.includes(cartas[i]!.nombre)) return;
    const a = [...abiertas, i]; setAbiertas(a);
    if (a.length === 2) setTimeout(() => { if (cartas[a[0]!]!.nombre === cartas[a[1]!]!.nombre) setListas((l) => [...l, cartas[a[0]!]!.nombre]); setAbiertas([]); }, 800);
  };
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between"><p className="text-sm text-muted-foreground">Encuentra los pares de emociones · {listas.length}/6</p><button onClick={() => { setCartas(crear()); setListas([]); setAbiertas([]); }} className={btnGhost}>Nuevo juego</button></div>
      <div className="mx-auto grid max-w-xl grid-cols-4 gap-3">
        {cartas.map((c, i) => {
          const vista = abiertas.includes(i) || listas.includes(c.nombre);
          return <button key={c.k} onClick={() => tocar(i)} className={`flex aspect-square flex-col items-center justify-center rounded-2xl text-3xl transition ${vista ? c.tono : "bg-primary"}`}>{vista ? <>{c.emoji}<span className="mt-1 text-xs">{c.nombre}</span></> : ""}</button>;
        })}
      </div>
    </Card>
  );
}
