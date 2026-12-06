import { describe, expect, it } from "vitest";
import { actividades, areas, salaTabs } from "@/lib/actividades";
import { edades, emociones, nivelIntensidad } from "@/lib/emociones";

describe("Actividades de Raíz", () => {
  it("usa las doce emociones pedidas (Nervios en lugar de Ansiedad)", () => {
    expect(emociones.map((e) => e.nombre)).toEqual(["Alegría", "Tristeza", "Enojo", "Calma", "Miedo", "Sorpresa", "Vergüenza", "Frustración", "Nervios", "Asco", "Envidia", "Orgullo"]);
  });
  it("el termómetro agrupa 1–3 baja, 4–6 moderada, 7–10 alta", () => {
    expect([1, 3, 4, 6, 7, 10].map(nivelIntensidad)).toEqual(["baja", "baja", "moderada", "moderada", "alta", "alta"]);
  });
  it("cada actividad disponible abre una pestaña existente de la sala", () => {
    for (const a of actividades) if (a.sala) expect(salaTabs).toContain(a.sala);
  });
  it("los identificadores de actividad no se repiten", () => {
    const ids = actividades.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("cada actividad pertenece a un área válida (o es transversal) y a algún grupo de edad", () => {
    const validas = [...areas.map((a) => a.id), "transversal"];
    for (const a of actividades) {
      expect(validas).toContain(a.area);
      expect(a.grupos.length).toBeGreaterThan(0);
    }
  });
  it("las edades son 6 a 11 y 12 a 18", () => {
    expect(edades.map((e) => e.label)).toEqual(["Niños · 6 a 11", "Adolescentes · 12 a 18"]);
  });
  it("las actividades que no se pidieron o que contradicen la privacidad no están en el catálogo", () => {
    const ids = actividades.map((a) => a.id);
    expect(ids).not.toContain("decir-no");
  });
});
