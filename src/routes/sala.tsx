import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, Brush, Dices, Heart, MessageCircle, Puzzle, TrafficCone } from "lucide-react";
import { PrototypeNotice } from "@/components/app/ui";
import { Pizarra } from "@/components/sala/Pizarra";
import { Tarjetas } from "@/components/sala/Tarjetas";
import { Ruleta } from "@/components/sala/Ruleta";
import { Conocernos } from "@/components/sala/Conocernos";
import { MapaCorporal } from "@/components/sala/MapaCorporal";
import { SalaProvider } from "@/lib/sala-estado";
import { Semaforo } from "@/components/sala/Semaforo";
import { Memoria } from "@/components/sala/Memoria";
import { salaTabs, type SalaTab } from "@/lib/actividades";
import { edades, type Edad } from "@/lib/emociones";

export const Route = createFileRoute("/sala")({
  validateSearch: (s: Record<string, unknown>): { actividad?: SalaTab; grupo?: Edad; incluir?: SalaTab[] } => {
    const out: { actividad?: SalaTab; grupo?: Edad; incluir?: SalaTab[] } = {};
    if (salaTabs.includes(s["actividad"] as SalaTab)) out.actividad = s["actividad"] as SalaTab;
    if (s["grupo"] === "ninos" || s["grupo"] === "adolescentes") out.grupo = s["grupo"];
    if (Array.isArray(s["incluir"])) {
      const lista = s["incluir"].filter((t): t is SalaTab => salaTabs.includes(t as SalaTab));
      if (lista.length) out.incluir = lista;
    }
    return out;
  },
  head: () => ({ meta: [
    { title: "Sala interactiva · Raíz" },
    { name: "description", content: "Actividades para la sesión: emociones, mapa corporal, semáforo, cartas para conocernos y pizarra." },
    { property: "og:title", content: "Sala interactiva · Raíz" },
    { property: "og:description", content: "Actividades para la sesión: emociones, mapa corporal, semáforo, cartas para conocernos y pizarra." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Sala,
});

const tabs: { id: SalaTab; label: string; icon: typeof Brush }[] = [
  { id: "pizarra", label: "Pizarra", icon: Brush },
  { id: "tarjetas", label: "Emociones", icon: Heart },
  { id: "ruleta", label: "Ruleta", icon: Dices },
  { id: "mapa", label: "Mapa corporal", icon: Activity },
  { id: "semaforo", label: "Semáforo", icon: TrafficCone },
  { id: "conocernos", label: "Conocernos", icon: MessageCircle },
  { id: "memoria", label: "Memoria", icon: Puzzle },
];

function Sala() {
  const { actividad, grupo, incluir } = Route.useSearch();
  const navigate = useNavigate({ from: "/sala" });
  const visibles = incluir ? tabs.filter((t) => incluir.includes(t.id)) : tabs;
  const tab = actividad ?? visibles[0]?.id ?? "pizarra";
  const [rol, setRol] = useState<"Psicóloga" | "Paciente">("Psicóloga");
  const [edad, setEdad] = useState<Edad>(grupo ?? "ninos");
  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <Link to="/psicologa/salas" className="font-display text-2xl">Raíz</Link>
          <span className="text-sm text-muted-foreground">Sala de sesión</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="inline-flex rounded-full bg-muted p-1 text-sm" role="group" aria-label="Edad">
            {edades.map((e) => <button key={e.id} onClick={() => setEdad(e.id)} className={`rounded-full px-3 py-1.5 transition ${edad === e.id ? "bg-card font-medium shadow-soft" : ""}`}>{e.label}</button>)}
          </div>
          <div className="inline-flex rounded-full bg-muted p-1 text-sm" role="group" aria-label="Interactuar como">
            {(["Psicóloga", "Paciente"] as const).map((r) => <button key={r} onClick={() => setRol(r)} className={`rounded-full px-3 py-1.5 transition ${rol === r ? "bg-card font-medium shadow-soft" : ""}`}>{r}</button>)}
          </div>
        </div>
      </div>
      <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {visibles.map((t) => (
          <button key={t.id} onClick={() => navigate({ search: (prev) => ({ ...prev, actividad: t.id }), replace: true })} className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm transition ${tab === t.id ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"}`}><t.icon className="h-4 w-4" />{t.label}</button>
        ))}
      </div>
      <SalaProvider>
      <div className="mt-6">
        {tab === "pizarra" && <Pizarra rol={rol} />}
        {tab === "tarjetas" && <Tarjetas rol={rol} edad={edad} />}
        {tab === "ruleta" && <Ruleta rol={rol} edad={edad} />}
        {tab === "mapa" && <MapaCorporal edad={edad} />}
        {tab === "semaforo" && <Semaforo edad={edad} />}
        {tab === "conocernos" && <Conocernos edad={edad} />}
        {tab === "memoria" && <Memoria edad={edad} />}
      </div>
      </SalaProvider>
      <div className="mt-6"><PrototypeNotice text="Vista de demostración en un solo dispositivo: aún no hay conexión en tiempo real entre psicóloga y paciente." /></div>
    </main>
  );
}
