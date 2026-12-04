// Zonas del cuerpo para el mapa de emociones. Las medidas coinciden con la silueta de frente.
export type Forma =
  | { tipo: "circulo"; cx: number; cy: number; r: number }
  | { tipo: "elipse"; cx: number; cy: number; rx: number; ry: number }
  | { tipo: "rect"; x: number; y: number; w: number; h: number; rx: number; rot?: string };

export type Zona = { id: string; nombre: string; centro: [number, number]; forma: Forma };

/** Contorno del cuerpo. Se dibuja primero y las zonas quedan encima. */
export const silueta: Forma[] = [
  { tipo: "circulo", cx: 100, cy: 44, r: 30 },
  { tipo: "rect", x: 88, y: 66, w: 24, h: 22, rx: 8 },
  { tipo: "rect", x: 58, y: 84, w: 84, h: 132, rx: 30 },
  { tipo: "rect", x: 30, y: 92, w: 26, h: 128, rx: 13, rot: "rotate(9 43 92)" },
  { tipo: "rect", x: 144, y: 92, w: 26, h: 128, rx: 13, rot: "rotate(-9 157 92)" },
  { tipo: "rect", x: 63, y: 190, w: 34, h: 182, rx: 17 },
  { tipo: "rect", x: 103, y: 190, w: 34, h: 182, rx: 17 },
  { tipo: "elipse", cx: 76, cy: 374, rx: 22, ry: 10 },
  { tipo: "elipse", cx: 124, cy: 374, rx: 22, ry: 10 },
];

/** Izquierda y derecha según lo que se ve en la pantalla, para que sea fácil de señalar. */
export const zonas: Zona[] = [
  { id: "cabeza", nombre: "Cabeza", centro: [100, 44], forma: { tipo: "circulo", cx: 100, cy: 44, r: 28 } },
  { id: "cuello", nombre: "Cuello", centro: [100, 76], forma: { tipo: "rect", x: 89, y: 67, w: 22, h: 18, rx: 8 } },
  { id: "hombros", nombre: "Hombros", centro: [100, 96], forma: { tipo: "rect", x: 60, y: 86, w: 80, h: 20, rx: 10 } },
  { id: "pecho", nombre: "Pecho", centro: [100, 128], forma: { tipo: "rect", x: 64, y: 108, w: 72, h: 40, rx: 16 } },
  { id: "abdomen", nombre: "Abdomen", centro: [100, 170], forma: { tipo: "rect", x: 64, y: 150, w: 72, h: 40, rx: 16 } },
  { id: "cadera", nombre: "Cadera", centro: [100, 202], forma: { tipo: "rect", x: 64, y: 192, w: 72, h: 20, rx: 10 } },
  { id: "brazo-izq", nombre: "Brazo izquierdo", centro: [33, 150], forma: { tipo: "rect", x: 31, y: 94, w: 24, h: 106, rx: 12, rot: "rotate(9 43 92)" } },
  { id: "brazo-der", nombre: "Brazo derecho", centro: [167, 150], forma: { tipo: "rect", x: 145, y: 94, w: 24, h: 106, rx: 12, rot: "rotate(-9 157 92)" } },
  { id: "mano-izq", nombre: "Mano izquierda", centro: [26, 208], forma: { tipo: "circulo", cx: 26, cy: 208, r: 12 } },
  { id: "mano-der", nombre: "Mano derecha", centro: [174, 208], forma: { tipo: "circulo", cx: 174, cy: 208, r: 12 } },
  { id: "pierna-izq", nombre: "Pierna izquierda", centro: [80, 280], forma: { tipo: "rect", x: 64, y: 192, w: 32, h: 176, rx: 16 } },
  { id: "pierna-der", nombre: "Pierna derecha", centro: [120, 280], forma: { tipo: "rect", x: 104, y: 192, w: 32, h: 176, rx: 16 } },
  { id: "pie-izq", nombre: "Pie izquierdo", centro: [76, 374], forma: { tipo: "elipse", cx: 76, cy: 374, rx: 21, ry: 9 } },
  { id: "pie-der", nombre: "Pie derecho", centro: [124, 374], forma: { tipo: "elipse", cx: 124, cy: 374, rx: 21, ry: 9 } },
];

export const nombreZona = (id: string) => zonas.find((z) => z.id === id)?.nombre ?? id;

export const sensaciones: string[] = [
  "Calor",
  "Frío",
  "Presión",
  "Peso",
  "Movimiento",
  "Ritmo o aceleración",
  "Cosquilleo",
  "Adormecimiento",
  "Otra sensación",
];
