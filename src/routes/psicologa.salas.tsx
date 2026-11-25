import { createFileRoute, Link } from "@tanstack/react-router";
import { Brush, Dices, Heart, LayoutGrid } from "lucide-react";
import { Card, PageHeader, PrototypeNotice, btn } from "@/components/app/ui";
import { pacientes } from "@/lib/mock";

export const Route = createFileRoute("/psicologa/salas")({
  head: () => ({ meta: [
    { title: "Salas interactivas · Raíz" },
    { name: "description", content: "Crea salas interactivas para tus sesiones." },
    { property: "og:title", content: "Salas interactivas · Raíz" },
    { property: "og:description", content: "Crea salas interactivas para tus sesiones." },
  ] }),
  component: Salas,
});

const herramientas = [
  { n: "Pizarra", i: Brush }, { n: "Tarjetas de emociones", i: Heart }, { n: "Ruleta", i: Dices }, { n: "Juegos", i: LayoutGrid },
];

function Salas() {
  return (
    <>
      <PageHeader title="Salas interactivas" subtitle="Prepara un espacio compartido para la sesión." />
      <Card className="max-w-2xl">
        <h2 className="text-xl">Nueva sala</h2>
        <label className="mt-5 block text-sm font-medium">Paciente</label>
        <select className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm">
          {pacientes.map((p) => <option key={p.id}>{p.alias}</option>)}
        </select>
        <p className="mt-5 text-sm font-medium">Herramientas incluidas</p>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {herramientas.map((h) => (
            <label key={h.n} className="flex items-center gap-3 rounded-xl bg-muted p-3 text-sm"><input type="checkbox" defaultChecked className="accent-primary" /><h.i className="h-4 w-4" />{h.n}</label>
          ))}
        </div>
        <Link to="/sala" className={`${btn} mt-6`}>Crear y entrar a la sala</Link>
      </Card>
      <div className="mt-6 max-w-2xl"><PrototypeNotice text="En esta versión la sala funciona en este dispositivo; la conexión en tiempo real con el paciente se añadirá después." /></div>
    </>
  );
}
