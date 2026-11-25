import { createFileRoute, Link } from "@tanstack/react-router";
import { CalendarDays, CheckCircle2, Users, Video } from "lucide-react";
import { Card, PageHeader, Pill, PrototypeNotice, btn } from "@/components/app/ui";
import { sesiones, recursos } from "@/lib/mock";

export const Route = createFileRoute("/psicologa/")({
  head: () => ({ meta: [
    { title: "Inicio · Panel de psicóloga · Raíz" },
    { name: "description", content: "Resumen de la actividad semanal." },
    { property: "og:title", content: "Panel de psicóloga · Raíz" },
    { property: "og:description", content: "Resumen de la actividad semanal." },
  ] }),
  component: Inicio,
});

function Inicio() {
  const stats = [
    { label: "Sesiones esta semana", valor: 12, icon: CalendarDays, tono: "bg-sage-soft" },
    { label: "Pacientes activos", valor: 5, icon: Users, tono: "bg-sand" },
    { label: "Actividades completadas", valor: 8, icon: CheckCircle2, tono: "bg-clay-soft" },
  ];
  return (
    <>
      <PageHeader title="Buenas tardes, Camila" subtitle="Este es el resumen de tu semana."
        action={<Link to="/sala" className={btn}><Video className="h-4 w-4" />Abrir sala</Link>} />
      <div className="grid gap-5 md:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label}>
            <div className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${s.tono}`}><s.icon className="h-5 w-5" /></div>
            <p className="font-display text-4xl text-foreground">{s.valor}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
          </Card>
        ))}
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="mb-4 text-xl">Próximas sesiones</h2>
          <ul className="divide-y divide-border">
            {sesiones.slice(0, 4).map((s, i) => (
              <li key={i} className="flex items-center justify-between py-3">
                <div><p className="font-medium text-foreground">{s.paciente}</p><p className="text-sm text-muted-foreground">{s.dia} · {s.hora}</p></div>
                <Pill className={s.modalidad === "Sala interactiva" ? "bg-sage-soft" : "bg-secondary"}>{s.modalidad}</Pill>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-4 text-xl">Recursos recientes</h2>
          <ul className="space-y-3">
            {recursos.slice(0, 4).map((r) => (
              <li key={r.id} className="rounded-xl bg-muted p-3"><p className="text-sm font-medium">{r.titulo}</p><p className="text-xs text-muted-foreground">{r.tipo} · {r.minutos} min</p></li>
            ))}
          </ul>
        </Card>
      </div>
      <div className="mt-8"><PrototypeNotice /></div>
    </>
  );
}
