import { createFileRoute, Link } from "@tanstack/react-router";
import { PrototypeNotice, btn } from "@/components/app/ui";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Raíz — Un espacio para conocerse, comprenderse y desarrollar recursos" },
      { name: "description", content: "Herramientas y actividades interactivas para complementar el trabajo terapéutico con niños y adolescentes." },
      { property: "og:title", content: "Raíz" },
      { property: "og:description", content: "Un espacio para conocerse, comprenderse y desarrollar recursos." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
      <p className="mb-3 text-sm font-medium uppercase tracking-widest text-primary">Raíz</p>
      <h1 className="max-w-2xl text-4xl leading-tight text-foreground md:text-6xl">Un espacio para conocerse, comprenderse y desarrollar recursos.</h1>
      <p className="mt-5 max-w-xl text-lg text-muted-foreground">Actividades interactivas para complementar el trabajo terapéutico con niños y adolescentes.</p>
      <div className="mt-10">
        <Link to="/psicologa" className={btn}>Entrar a mi espacio</Link>
      </div>
      <div className="mt-12">
        <PrototypeNotice text="Prototipo con información ficticia. Aún no hay cuentas, salas con enlace ni sincronización en tiempo real." />
      </div>
    </main>
  );
}
