import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card, PageHeader, PrototypeNotice } from "@/components/app/ui";
import { pacientes, recursos } from "@/lib/mock";

export const Route = createFileRoute("/psicologa/asignaciones")({
  head: () => ({ meta: [
    { title: "Actividades en casa · Raíz" },
    { name: "description", content: "Gestiona las actividades fuera de sesión de cada paciente." },
    { property: "og:title", content: "Actividades en casa · Raíz" },
    { property: "og:description", content: "Gestiona las actividades fuera de sesión de cada paciente." },
  ] }),
  component: Asignaciones,
});

function Asignaciones() {
  const [sel, setSel] = useState(pacientes[0]!.id);
  const [mapa, setMapa] = useState<Record<string, string[]>>({ p1: ["r1", "r2", "r5"], p2: ["r3", "r6"], p3: ["r1", "r2", "r4", "r5"], p4: ["r3"], p5: ["r4", "r6"] });
  const actuales = mapa[sel] ?? [];
  const toggle = (id: string) => setMapa((m) => ({ ...m, [sel]: actuales.includes(id) ? actuales.filter((x) => x !== id) : [...actuales, id] }));
  return (
    <>
      <PageHeader title="Actividades en casa" subtitle="Elige qué puede realizar cada paciente fuera de sesión." />
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <Card className="p-3">
          {pacientes.map((p) => (
            <button key={p.id} onClick={() => setSel(p.id)} className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition ${sel === p.id ? "bg-sage-soft font-medium" : "hover:bg-muted"}`}>
              {p.alias}<span className="text-xs text-muted-foreground">{(mapa[p.id] ?? []).length}</span>
            </button>
          ))}
        </Card>
        <div className="grid gap-3">
          {recursos.map((r) => {
            const on = actuales.includes(r.id);
            return (
              <Card key={r.id} className="flex items-center justify-between gap-4 p-4">
                <div><p className="font-medium">{r.titulo}</p><p className="text-sm text-muted-foreground">{r.tipo} · {r.minutos} min</p></div>
                <button onClick={() => toggle(r.id)} className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${on ? "bg-primary text-primary-foreground" : "border border-border hover:bg-muted"}`}>{on ? "Asignada" : "Asignar"}</button>
              </Card>
            );
          })}
        </div>
      </div>
      <div className="mt-8"><PrototypeNotice text="Los cambios se guardan solo mientras la página está abierta." /></div>
    </>
  );
}
