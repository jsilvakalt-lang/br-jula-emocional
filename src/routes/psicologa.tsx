import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { BookOpen, LayoutGrid } from "lucide-react";

export const Route = createFileRoute("/psicologa")({ component: Layout });

const nav = [
  { to: "/psicologa/biblioteca", label: "Biblioteca", icon: BookOpen },
  { to: "/psicologa/salas", label: "Salas", icon: LayoutGrid },
] as const;

function Layout() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="border-b border-sidebar-border bg-sidebar p-4 md:w-64 md:border-b-0 md:border-r md:p-6">
        <Link to="/" className="mb-8 hidden font-display text-2xl text-foreground md:block">Raíz</Link>
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {nav.map((n) => (
            <Link key={n.to} to={n.to}
              className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-sidebar-foreground transition hover:bg-sidebar-accent"
              activeProps={{ className: "bg-sidebar-accent font-medium" }}>
              <n.icon className="h-4 w-4" /> {n.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 px-6 py-8 md:px-12 md:py-12"><Outlet /></main>
    </div>
  );
}
