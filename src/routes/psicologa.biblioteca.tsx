import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { Card, PageHeader, Pill, btn } from "@/components/app/ui";
import { EmotionFace } from "@/components/app/EmotionFace";
import { actividades, areas, etiquetaGrupos, gruposEdad, type Actividad, type AreaId } from "@/lib/actividades";
import type { Edad } from "@/lib/emociones";

type Busqueda = { area?: AreaId; grupo?: Edad };

export const Route = createFileRoute("/psicologa/biblioteca")({
  validateSearch: (s: Record<string, unknown>): Busqueda => {
    const out: Busqueda = {};
    const area = areas.find((a) => a.id === s["area"]);
    if (area) out.area = area.id;
    if (s["grupo"] === "ninos" || s["grupo"] === "adolescentes") out.grupo = s["grupo"];
    return out;
  },
  head: () => ({ meta: [
    { title: "Biblioteca de actividades · Raíz" },
    { name: "description", content: "Actividades organizadas en cuatro áreas para usar en sesión, para niños y adolescentes." },
    { property: "og:title", content: "Biblioteca de actividades · Raíz" },
    { property: "og:description", content: "Actividades organizadas en cuatro áreas para usar en sesión, para niños y adolescentes." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Biblioteca,
});

const chip = (activo: boolean) => `rounded-full px-4 py-2 text-sm transition ${activo ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"}`;

function Biblioteca() {
  const { area, grupo } = Route.useSearch();
  const navigate = useNavigate({ from: "/psicologa/biblioteca" });
  const [q, setQ] = useState("");
  const coincide = (t: string) => t.toLowerCase().includes(q.trim().toLowerCase());
  const filtra = (x: Actividad) => (!grupo || x.grupos.includes(grupo)) && (coincide(x.nombre) || coincide(x.tema) || coincide(x.descripcion));
  const visibles = areas.filter((a) => !area || a.id === area);
  const transversales = actividades.filter((x) => x.area === "transversal" && filtra(x));

  const tarjeta = (x: Actividad, fondo: string) => {
    // Al abrir, la sala parte en el grupo filtrado o, si la actividad es de un solo grupo, en ese.
    const grupoSala = grupo ?? (x.grupos.length === 1 ? x.grupos[0] : undefined);
    return (
      <Card key={x.id} className="flex flex-col overflow-hidden p-0">
        <div className={`flex h-28 items-center justify-center gap-1 ${fondo}`}>{x.portada.map((p) => <EmotionFace key={p} id={p} className="h-16 w-16" />)}</div>
        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs text-muted-foreground">{x.tema}</p>
          <h3 className="mt-1 text-lg">{x.nombre}</h3>
          <p className="mt-2 flex-1 text-sm text-muted-foreground">{x.descripcion}</p>
          <div className="mt-4 flex items-center justify-between gap-2">
            <span className="text-xs text-muted-foreground">{etiquetaGrupos(x.grupos)}</span>
            {x.sala
              ? <Link to="/sala" search={{ actividad: x.sala, ...(grupoSala ? { grupo: grupoSala } : {}) }} className={`${btn} px-4 py-2`}>Abrir</Link>
              : <Pill className="bg-muted">En preparación</Pill>}
          </div>
        </div>
      </Card>
    );
  };

  return (
    <>
      <PageHeader title="Biblioteca" subtitle="Actividades organizadas en cuatro áreas, para niños (6 a 11) y adolescentes (12 a 18)." />
      <div className="mb-3 flex flex-wrap items-center gap-2" role="group" aria-label="Grupo de edad">
        <button onClick={() => navigate({ search: ({ area: a }) => (a ? { area: a } : {}) })} className={chip(!grupo)}>Todos</button>
        {gruposEdad.map((g) => <button key={g.id} onClick={() => navigate({ search: (p) => ({ ...p, grupo: g.id }) })} className={chip(grupo === g.id)}>{g.label} · {g.rango}</button>)}
      </div>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <button onClick={() => navigate({ search: ({ grupo: g }) => (g ? { grupo: g } : {}) })} className={chip(!area)}>Todas las áreas</button>
        {areas.map((a) => <button key={a.id} onClick={() => navigate({ search: (p) => ({ ...p, area: a.id }) })} className={chip(area === a.id)}>{a.numero}. {a.nombre}</button>)}
        <label className="ml-auto flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm"><Search className="h-4 w-4 text-muted-foreground" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar actividad" className="w-40 bg-transparent outline-none" /></label>
      </div>
      <div className="space-y-10">
        {visibles.map((a) => {
          const lista = actividades.filter((x) => x.area === a.id && filtra(x));
          return (
            <section key={a.id}>
              <div className="mb-4 flex items-center gap-3"><span className={`flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg ${a.fondo}`}>{a.numero}</span><h2 className="text-2xl">{a.nombre}</h2></div>
              <div className="mb-4 flex flex-wrap gap-2">{a.temas.map((t) => <Pill key={t}>{t}</Pill>)}</div>
              {lista.length === 0 ? <p className="text-sm text-muted-foreground">Sin actividades que coincidan.</p> : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{lista.map((x) => tarjeta(x, a.fondo))}</div>
              )}
            </section>
          );
        })}
        {!area && transversales.length > 0 && (
          <section>
            <h2 className="mb-1 text-2xl">Actividad que recorre las cuatro áreas</h2>
            <p className="mb-4 text-sm text-muted-foreground">Para conversar y explorar, no para competir.</p>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{transversales.map((x) => tarjeta(x, "bg-sand"))}</div>
          </section>
        )}
      </div>
    </>
  );
}
