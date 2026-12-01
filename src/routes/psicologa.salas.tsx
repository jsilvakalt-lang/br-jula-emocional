import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Card, PageHeader, PrototypeNotice, btn } from "@/components/app/ui";
import { actividades, gruposEdad } from "@/lib/actividades";
import type { Edad } from "@/lib/emociones";

export const Route = createFileRoute("/psicologa/salas")({
  head: () => ({ meta: [
    { title: "Salas de sesión · Raíz" },
    { name: "description", content: "Prepara una sala para la sesión: elige el grupo de edad y las actividades." },
    { property: "og:title", content: "Salas de sesión · Raíz" },
    { property: "og:description", content: "Prepara una sala para la sesión: elige el grupo de edad y las actividades." },
  ] }),
  component: Salas,
});

function Salas() {
  const [grupo, setGrupo] = useState<Edad>("ninos");
  const [elegidas, setElegidas] = useState<Record<string, boolean>>({});
  // Solo las actividades que ya existen y están pensadas para el grupo elegido.
  const disponibles = actividades.filter((a) => a.sala && a.grupos.includes(grupo));
  const marcada = (id: string) => elegidas[id] ?? true;
  const seleccion = disponibles.filter((a) => marcada(a.id));
  return (
    <>
      <PageHeader title="Salas de sesión" subtitle="Prepara un espacio para la sesión." />
      <Card className="max-w-2xl">
        <h2 className="text-xl">Nueva sala</h2>
        <p className="mt-5 text-sm font-medium">Grupo de edad</p>
        <div className="mt-2 inline-flex rounded-full bg-muted p-1 text-sm" role="group" aria-label="Grupo de edad">
          {gruposEdad.map((g) => (
            <button key={g.id} onClick={() => setGrupo(g.id)} className={`rounded-full px-4 py-2 transition ${grupo === g.id ? "bg-card font-medium shadow-soft" : ""}`}>{g.label} · {g.rango}</button>
          ))}
        </div>
        <p className="mt-5 text-sm font-medium">Actividades de la sala</p>
        <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {disponibles.map((a) => (
            <label key={a.id} className="flex items-center gap-3 rounded-xl bg-muted p-3 text-sm">
              <input type="checkbox" checked={marcada(a.id)} onChange={(e) => setElegidas({ ...elegidas, [a.id]: e.target.checked })} className="accent-primary" />
              {a.nombre}
            </label>
          ))}
        </div>
        {seleccion.length === 0 ? (
          <p className="mt-6 text-sm text-muted-foreground">Elige al menos una actividad para crear la sala.</p>
        ) : (
          <Link to="/sala" search={{ grupo, incluir: seleccion.map((a) => a.sala!) }} className={`${btn} mt-6`}>Crear y entrar a la sala</Link>
        )}
      </Card>
      <div className="mt-6 max-w-2xl"><PrototypeNotice text="En esta versión la sala funciona solo en este dispositivo: no genera enlace para el paciente ni conexión en tiempo real." /></div>
    </>
  );
}
