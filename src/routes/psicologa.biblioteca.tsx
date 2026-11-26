import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { Card, PageHeader, Pill, btn } from "@/components/app/ui";
import { EmotionFace } from "@/components/app/EmotionFace";
import { actividades, areas, type AreaId } from "@/lib/actividades";
import { recursos } from "@/lib/mock";

export const Route = createFileRoute("/psicologa/biblioteca")({
  validateSearch: (s: Record<string, unknown>): { area?: AreaId } =>
    areas.some((a) => a.id === s["area"]) ? { area: s["area"] as AreaId } : {},
  head: () => ({ meta: [
    { title: "Biblioteca de actividades · Raíz" },
    { name: "description", content: "Actividades organizadas en cuatro áreas para usar en sesión." },
    { property: "og:title", content: "Biblioteca de actividades · Raíz" },
    { property: "og:description", content: "Actividades organizadas en cuatro áreas para usar en sesión." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Biblioteca,
});

function Biblioteca() {
  const { area } = Route.useSearch();
  const [q, setQ] = useState("");
  const visibles = areas.filter((a) => !area || a.id === area);
  const coincide = (t: string) => t.toLowerCase().includes(q.trim().toLowerCase());
  return (
    <>
      <PageHeader title="Biblioteca" subtitle="Actividades organizadas en cuatro áreas, para niños (4–11) y adolescentes (12–18)." />
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Link to="/psicologa/biblioteca" search={{}} className={`rounded-full px-4 py-2 text-sm transition ${!area ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"}`}>Todas</Link>
        {areas.map((a) => <Link key={a.id} to="/psicologa/biblioteca" search={{ area: a.id }} className={`rounded-full px-4 py-2 text-sm transition ${area === a.id ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"}`}>{a.numero}. {a.nombre}</Link>)}
        <label className="ml-auto flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm"><Search className="h-4 w-4 text-muted-foreground" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar actividad" className="w-40 bg-transparent outline-none" /></label>
      </div>
      <div className="space-y-10">
        {visibles.map((a) => {
          const lista = actividades.filter((x) => x.area === a.id && (coincide(x.nombre) || coincide(x.tema) || coincide(x.descripcion)));
          return (
            <section key={a.id}>
              <div className="mb-4 flex items-center gap-3"><span className={`flex h-10 w-10 items-center justify-center rounded-xl font-display text-lg ${a.fondo}`}>{a.numero}</span><h2 className="text-2xl">{a.nombre}</h2></div>
              <div className="mb-4 flex flex-wrap gap-2">{a.temas.map((t) => <Pill key={t}>{t}</Pill>)}</div>
              {lista.length === 0 ? <p className="text-sm text-muted-foreground">Sin actividades que coincidan.</p> : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {lista.map((x) => (
                    <Card key={x.id} className="flex flex-col p-0 overflow-hidden">
                      <div className={`flex h-28 items-center justify-center gap-1 ${a.fondo}`}>{x.portada.map((p) => <EmotionFace key={p} id={p} className="h-16 w-16" />)}</div>
                      <div className="flex flex-1 flex-col p-5">
                        <p className="text-xs text-muted-foreground">{x.tema}</p>
                        <h3 className="mt-1 text-lg">{x.nombre}</h3>
                        <p className="mt-2 flex-1 text-sm text-muted-foreground">{x.descripcion}</p>
                        <div className="mt-4 flex items-center justify-between gap-2">
                          <span className="text-xs text-muted-foreground">{x.edades}</span>
                          {x.sala ? <Link to="/sala" search={{ actividad: x.sala }} className={`${btn} px-4 py-2`}>Abrir</Link> : <Pill className="bg-muted">En preparación</Pill>}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
      <section className="mt-12">
        <h2 className="mb-4 text-2xl">Recursos para casa</h2>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {recursos.filter((r) => coincide(r.titulo)).map((r) => (
            <Card key={r.id}><Pill className="bg-sage-soft">{r.tipo}</Pill><h3 className="mt-4 text-lg">{r.titulo}</h3><p className="mt-2 text-sm text-muted-foreground">{r.descripcion}</p><p className="mt-4 text-xs text-muted-foreground">{r.edad} años · {r.minutos} min</p></Card>
          ))}
        </div>
      </section>
    </>
  );
}
