import type { EmocionId } from "@/lib/emociones";

/** Colores para marcar una emoción en el cuerpo. No están ligados a ninguna emoción: cada persona elige el suyo. */
export const colores = [
  { id: "rojo", nombre: "Rojo", tinta: "--ink-3" },
  { id: "naranjo", nombre: "Naranjo", tinta: "--ink-4" },
  { id: "amarillo", nombre: "Amarillo", tinta: "--ink-5" },
  { id: "verde", nombre: "Verde", tinta: "--ink-6" },
  { id: "celeste", nombre: "Celeste", tinta: "--ink-8" },
  { id: "azul", nombre: "Azul", tinta: "--ink-9" },
  { id: "morado", nombre: "Morado", tinta: "--ink-10" },
  { id: "rosado", nombre: "Rosado", tinta: "--ink-11" },
  { id: "cafe", nombre: "Café", tinta: "--ink-2" },
  { id: "negro", nombre: "Negro", tinta: "--ink-1" },
] as const;
export type ColorId = (typeof colores)[number]["id"];

/** Cómo se puede sentir una emoción en el cuerpo. Además existe "Otra", que se escribe libremente. */
export const sensaciones = [
  { grupo: "Temperatura", items: ["Frío", "Calor"] },
  { grupo: "Textura", items: ["Pinchudo", "Suave", "Duro", "Blando"] },
  { grupo: "Otras sensaciones", items: ["Presión", "Peso", "Cosquilleo", "Temblor", "Aceleración", "Adormecimiento", "Vacío"] },
] as const;
export const sensacionesLista: string[] = sensaciones.flatMap((g) => [...g.items]);

/** Zonas del cuerpo. Izquierda y derecha se refieren a la figura tal como se ve en pantalla. */
export const zonas = [
  { id: "cabeza", nombre: "Cabeza" },
  { id: "cuello", nombre: "Cuello" },
  { id: "pecho", nombre: "Pecho" },
  { id: "guata", nombre: "Guata" },
  { id: "brazo-izq", nombre: "Brazo izquierdo" },
  { id: "brazo-der", nombre: "Brazo derecho" },
  { id: "pierna-izq", nombre: "Pierna izquierda" },
  { id: "pierna-der", nombre: "Pierna derecha" },
  { id: "pie-izq", nombre: "Pie izquierdo" },
  { id: "pie-der", nombre: "Pie derecho" },
] as const;

export type Registro = {
  id: string;
  emocion: EmocionId;
  color: ColorId;
  sensacion: string;
  zonas: string[];
  intensidad: number;
};

export const nombreZona = (id: string) => zonas.find((z) => z.id === id)?.nombre ?? id;
export const textoZonas = (ids: string[]) => zonas.filter((z) => ids.includes(z.id)).map((z) => z.nombre).join(", ");

/** Qué le falta a un registro para poder agregarse (lista vacía = completo). */
export function faltantes(r: { emocion: EmocionId | null; color: ColorId | null; sensacion: string; zonas: string[] }): string[] {
  const f: string[] = [];
  if (!r.emocion) f.push("una emoción");
  if (!r.color) f.push("un color");
  if (!r.sensacion.trim()) f.push("cómo se siente");
  if (r.zonas.length === 0) f.push("dónde (toca el cuerpo)");
  return f;
}

/** Color con el que se pinta cada zona: el del registro más reciente que la incluye. */
export function colorPorZona(registros: Registro[]): Record<string, ColorId> {
  const out: Record<string, ColorId> = {};
  for (const r of registros) for (const z of r.zonas) out[z] = r.color;
  return out;
}
