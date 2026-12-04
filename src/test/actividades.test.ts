import { describe, expect, it } from "vitest";
import { actividades, areas, salaTabs } from "@/lib/actividades";
import { colorPorDefecto, emociones, edades, nivelIntensidad, paleta } from "@/lib/emociones";
import { nombreZona, sensaciones, zonas } from "@/lib/cuerpo";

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

describe("Colores y mapa corporal", () => {
  it("cada emoción tiene un mensaje del personaje que no habla por todas las personas", () => {
    for (const e of emociones) {
      expect(e.mensaje.length).toBeGreaterThan(20);
      expect(e.mensaje).not.toMatch(/\b(siempre|nunca|todos|todas)\b/);
    }
  });
  it("las sensaciones son exactamente las nueve pedidas", () => {
    expect(sensaciones).toEqual(["Calor", "Frío", "Presión", "Peso", "Movimiento", "Ritmo o aceleración", "Cosquilleo", "Adormecimiento", "Otra sensación"]);
  });
  it("las zonas del cuerpo no se repiten y cada una tiene nombre", () => {
    const ids = zonas.map((z) => z.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const z of zonas) expect(z.nombre.length).toBeGreaterThan(0);
  });
  it("una zona conocida se nombra y una desconocida no queda vacía", () => {
    expect(nombreZona("cabeza")).toBe("Cabeza");
    expect(nombreZona("no-existe")).toBe("no-existe");
  });
  it("el color con el que parte cada emoción está en la paleta que elige el paciente", () => {
    const tokens = paleta.map((c) => c.token);
    for (const e of emociones) expect(tokens).toContain(colorPorDefecto[e.id]);
  });
});
