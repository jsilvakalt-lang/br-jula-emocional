import { createFileRoute } from "@tanstack/react-router";
import { Card, PageHeader, Pill, btn } from "@/components/app/ui";
import { sesiones } from "@/lib/mock";

export const Route = createFileRoute("/psicologa/agenda")({
  head: () => ({ meta: [
    { title: "Agenda · Raíz" },
    { name: "description", content: "Agenda semanal de sesiones." },
    { property: "og:title", content: "Agenda · Raíz" },
    { property: "og:description", content: "Agenda semanal de sesiones." },
  ] }),
  component: Agenda,
});

const dias = ["Lun 30", "Mar 1", "Mié 2", "Jue 26", "Vie 27"];
const horas = ["10:00", "11:30", "15:00", "16:00", "17:30"];

function Agenda() {
  return (
    <>
      <PageHeader title="Agenda" subtitle="Semana del 26 de noviembre" action={<button className={btn} disabled title="Disponible próximamente">Nueva sesión</button>} />
      <Card className="overflow-x-auto p-0">
        <div className="grid min-w-[640px] grid-cols-[80px_repeat(5,1fr)]">
          <div />
          {dias.map((d) => <div key={d} className="border-b border-border p-4 text-sm font-medium">{d}</div>)}
          {horas.map((h) => (
            <div key={h} className="contents">
              <div className="border-b border-border p-4 text-xs text-muted-foreground">{h}</div>
              {dias.map((d) => {
                const s = sesiones.find((x) => x.hora === h && x.dia.split(" ")[1] === d.split(" ")[1]);
                return (
                  <div key={d} className="min-h-20 border-b border-l border-border p-2">
                    {s && <div className={`rounded-xl p-3 ${s.modalidad === "Sala interactiva" ? "bg-sage-soft" : "bg-sand"}`}><p className="text-sm font-medium">{s.paciente}</p><p className="text-xs text-muted-foreground">{s.modalidad}</p></div>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Card>
      <div className="mt-6 grid gap-3">
        {sesiones.map((s, i) => (
          <Card key={i} className="flex items-center justify-between p-4"><span>{s.dia} · {s.hora} — <b className="font-medium">{s.paciente}</b></span><Pill>{s.modalidad}</Pill></Card>
        ))}
      </div>
    </>
  );
}
