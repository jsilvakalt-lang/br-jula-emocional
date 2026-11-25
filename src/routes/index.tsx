import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf, Sparkles, Users } from "lucide-react";
import { PrototypeNotice } from "@/components/app/ui";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Raíz — Elige tu espacio" },
      { name: "description", content: "Accede al panel de la psicóloga, al espacio del paciente o a la sala interactiva." },
      { property: "og:title", content: "Raíz — Elige tu espacio" },
      { property: "og:description", content: "Plataforma cálida para psicología clínica con niños y adolescentes." },
    ],
  }),
  component: Index,
});

const espacios = [
  { to: "/psicologa", titulo: "Panel de psicóloga", texto: "Agenda, pacientes, biblioteca y salas.", icon: Leaf, tono: "bg-sage-soft" },
  { to: "/paciente", titulo: "Espacio del paciente", texto: "Actividades asignadas y lo ya realizado.", icon: Sparkles, tono: "bg-clay-soft" },
  { to: "/sala", titulo: "Sala interactiva", texto: "Pizarra, emociones y juegos compartidos.", icon: Users, tono: "bg-sand" },
] as const;

function Index() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-16">
      <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">Raíz</p>
      <h1 className="max-w-2xl text-4xl leading-tight text-foreground md:text-6xl">Un espacio cálido para acompañar a crecer.</h1>
      <p className="mt-5 max-w-xl text-lg text-muted-foreground">Elige con qué espacio quieres explorar el prototipo.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {espacios.map((e) => (
          <Link key={e.to} to={e.to} className="group rounded-3xl border border-border bg-card p-7 shadow-soft transition hover:-translate-y-1">
            <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl ${e.tono}`}><e.icon className="h-6 w-6 text-foreground" /></div>
            <h2 className="text-xl text-foreground">{e.titulo}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{e.texto}</p>
            <span className="mt-6 inline-block text-sm font-medium text-primary group-hover:underline">Entrar →</span>
          </Link>
        ))}
      </div>
      <div className="mt-10"><PrototypeNotice text="Prototipo navegable con información ficticia. El inicio de sesión y los permisos se añadirán más adelante." /></div>
    </main>
  );
}
