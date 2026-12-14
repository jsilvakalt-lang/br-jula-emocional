import { emociones, type EmocionId } from "@/lib/emociones";

/** Ruta de la ilustración de cada emoción (archivos en la carpeta `public`). */
export const ilustracionEmocion = (id: EmocionId) => `/emocion-${id}.png`;

let precargado = false;
/**
 * Empieza a descargar las 12 ilustraciones de una vez (quedan en la memoria del navegador),
 * para que aparezcan al instante cuando se abra cualquier actividad con emociones.
 */
export function precargarIlustraciones(forzar = false) {
  if (typeof window === "undefined" || (precargado && !forzar)) return;
  precargado = true;
  for (const e of emociones) new Image().src = ilustracionEmocion(e.id);
}
precargarIlustraciones();

/**
 * Ilustración de cada emoción. Es la única que se usa en toda la plataforma (tarjetas, ruleta, memoria,
 * termómetro, diario…), así que para cambiarla basta con reemplazar el archivo `public/emocion-<id>.png`.
 * Los archivos deben ser livianos (menos de 30 KB cada uno) para que carguen rápido.
 * `sobrio` se mantiene por compatibilidad: las mismas ilustraciones sirven para niños y adolescentes.
 */
export function EmotionFace({ id, className = "h-20 w-20" }: { id: EmocionId; className?: string; sobrio?: boolean }) {
  const nombre = emociones.find((e) => e.id === id)?.nombre ?? id;
  return <img src={ilustracionEmocion(id)} alt={nombre} width={320} height={320} className={`${className} object-contain`} draggable={false} decoding="async" />;
}
