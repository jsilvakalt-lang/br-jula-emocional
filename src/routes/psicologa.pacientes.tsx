import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, PageHeader, Pill, PrototypeNotice } from "@/components/app/ui";
import { pacientes } from "@/lib/mock";

export const Route = createFileRoute("/psicologa/pacientes")({
  head: () => ({ meta: [
    { title: "Pacientes · Raíz" },
    { name: "description", content: "Listado de pacientes de ejemplo." },
    { property: "og:title", content: "Pacientes · Raíz" },
    { property: "og:description", content: "Listado de pacientes de ejemplo." },
  ] }),
  component: Pacientes,
});

function Pacientes() {
  return (
    <>
      <PageHeader title="Pacientes" subtitle="Nombres ficticios. Esta vista no incluye información clínica." />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {pacientes.map((p) => (
          <Card key={p.id}>
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-full font-display text-lg ${p.color}`}>{p.alias[0]}</div>
              <div><p className="font-medium">{p.alias}</p><p className="text-sm text-muted-foreground">{p.edad} años</p></div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2"><Pill>Próxima: {p.proxima}</Pill><Pill className="bg-sage-soft">{p.asignadas} actividades</Pill></div>
            <div className="mt-5 flex gap-3 text-sm">
              <Link to="/psicologa/asignaciones" className="font-medium text-primary hover:underline">Actividades</Link>
              <Link to="/sala" className="font-medium text-primary hover:underline">Abrir sala</Link>
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-8"><PrototypeNotice /></div>
    </>
  );
}
