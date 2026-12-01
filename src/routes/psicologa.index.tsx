import { createFileRoute, redirect } from "@tanstack/react-router";

// La biblioteca es la página principal del espacio de la psicóloga.
export const Route = createFileRoute("/psicologa/")({
  beforeLoad: () => {
    throw redirect({ to: "/psicologa/biblioteca", search: {} });
  },
});
