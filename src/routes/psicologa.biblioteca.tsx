import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card, PageHeader, Pill } from "@/components/app/ui";
import { recursos } from "@/lib/mock";

export const Route = createFileRoute("/psicologa/biblioteca")({
  head: () => ({ meta: [
    { title: "Biblioteca · Raíz" },
    { name: "description", content: "Actividades y recursos terapéuticos." },
    { property: "og:title", content: "Biblioteca · Raíz" },
    { property: "og:description", content: "Actividades y recursos terapéuticos." },
  ] }),
  component: Biblioteca,
});

const tipos = ["Todos", "Ejercicio", "Relajación", "Registro", "Lectura"];

function Biblioteca() {
  const [tipo, setTipo] = useState("Todos");
  const lista = recursos.filter((r) => tipo === "Todos" || r.tipo === tipo);
  return (
    <>
      <PageHeader title="Biblioteca" subtitle="Actividades y recursos para usar en sesión o en casa." />
      <div className="mb-6 flex flex-wrap gap-2">
        {tipos.map((t) => (
          <button key={t} onClick={() => setTipo(t)} className={`rounded-full px-4 py-2 text-sm transition ${tipo === t ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-muted"}`}>{t}</button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {lista.map((r) => (
          <Card key={r.id}>
            <Pill className="bg-sage-soft">{r.tipo}</Pill>
            <h3 className="mt-4 text-lg">{r.titulo}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{r.descripcion}</p>
            <p className="mt-4 text-xs text-muted-foreground">{r.edad} años · {r.minutos} min</p>
          </Card>
        ))}
      </div>
    </>
  );
}
