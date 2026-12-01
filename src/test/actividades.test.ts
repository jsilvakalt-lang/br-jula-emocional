import { describe, expect, it } from "vitest";
import { actividades, salaTabs } from "@/lib/actividades";
import { emociones, nivelIntensidad } from "@/lib/emociones";

describe("Actividades de Raíz", () => {
  it("usa exactamente las nueve emociones pedidas", () => {
    expect(emociones.map((e) => e.nombre)).toEqual(["Alegría", "Tristeza", "Enojo", "Calma", "Miedo", "Sorpresa", "Vergüenza", "Frustración", "Ansiedad"]);
  });
  it("el termómetro agrupa 1–3 baja, 4–6 moderada, 7–10 alta", () => {
    expect([1, 3, 4, 6, 7, 10].map(nivelIntensidad)).toEqual(["baja", "baja", "moderada", "moderada", "alta", "alta"]);
  });
  it("cada actividad disponible abre una pestaña existente de la sala", () => {
    for (const a of actividades) if (a.sala) expect(salaTabs).toContain(a.sala);
  });
});
