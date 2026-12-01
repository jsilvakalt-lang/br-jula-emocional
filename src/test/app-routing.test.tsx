import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
const rutaDe = (path: string) => {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  return router.matchRoutes(path).at(-1)?.routeId;
};

describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    expect(rutaDe("/")).not.toBe(rootRouteId);
  });
  it("existen la biblioteca, las salas y la sala", () => {
    for (const p of ["/psicologa/biblioteca", "/psicologa/salas", "/sala"]) expect(rutaDe(p)).not.toBe(rootRouteId);
  });
  it("ya no existen las pantallas de pacientes, agenda ni espacio del paciente", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const ids = Object.keys(router.routesById);
    for (const p of ["/paciente", "/psicologa/agenda", "/psicologa/pacientes", "/psicologa/asignaciones"]) expect(ids).not.toContain(p);
    expect(rutaDe("/paciente")).toBe(rootRouteId);
  });
});
