import type { EmocionId } from "@/lib/emociones";

/** Colores para pintar. No están ligados a ninguna emoción: cada persona elige el suyo. */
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
export const tintaDe = (id: ColorId) => colores.find((c) => c.id === id)!.tinta;
export const nombreColor = (id: ColorId) => colores.find((c) => c.id === id)!.nombre;

/** Cómo se puede sentir una emoción en el cuerpo (se pueden elegir todas las que se quiera). Además se pueden escribir otras. */
export const sensaciones = [
  { grupo: "Temperatura", items: ["Frío", "Calor"] },
  { grupo: "Textura", items: ["Pinchudo", "Suave", "Duro", "Blando"] },
  { grupo: "Otras sensaciones", items: ["Presión", "Peso", "Cosquilleo", "Temblor", "Aceleración", "Adormecimiento", "Vacío"] },
] as const;
export const sensacionesLista: string[] = sensaciones.flatMap((g) => [...g.items]);

/** Un trazo pintado sobre la figura. */
export type Marca = { color: ColorId; grosor: number; pts: [number, number][] };

/** Un registro: una emoción con sus sensaciones, su intensidad y lo que se pintó en el cuerpo. */
export type Registro = {
  id: string;
  emocion: EmocionId;
  sensaciones: string[];
  intensidad: number;
  marcas: Marca[];
};

/** Qué le falta a un registro para poder agregarse (lista vacía = completo). */
export function faltantes(r: { emocion: EmocionId | null; sensaciones: string[]; marcas: Marca[] }): string[] {
  const f: string[] = [];
  if (!r.emocion) f.push("una emoción");
  if (r.sensaciones.length === 0) f.push("cómo se siente");
  if (r.marcas.length === 0) f.push("pintar en la figura");
  return f;
}

/** Colores usados en un conjunto de trazos, sin repetir y en orden. */
export const coloresUsados = (marcas: Marca[]): ColorId[] => [...new Set(marcas.map((m) => m.color))];

/** Agrega o quita una sensación de la lista. */
export const alternarSensacion = (lista: string[], s: string): string[] => (lista.includes(s) ? lista.filter((x) => x !== s) : [...lista, s]);
