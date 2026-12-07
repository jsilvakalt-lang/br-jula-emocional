import { emociones, type EmocionId } from "@/lib/emociones";

/** Ruta de la ilustración de cada emoción (archivos en la carpeta `public`). */
export const ilustracionEmocion = (id: EmocionId) => `/emocion-${id}.png`;

/**
 * Ilustración de cada emoción. Es la única que se usa en toda la plataforma (tarjetas, ruleta, memoria,
 * termómetro, diario…), así que para cambiarla basta con reemplazar el archivo `public/emocion-<id>.png`.
 * `sobrio` se mantiene por compatibilidad: las mismas ilustraciones sirven para niños y adolescentes.
 */
export function EmotionFace({ id, className = "h-20 w-20" }: { id: EmocionId; className?: string; sobrio?: boolean }) {
  const nombre = emociones.find((e) => e.id === id)?.nombre ?? id;
  return <img src={ilustracionEmocion(id)} alt={nombre} className={`${className} object-contain`} draggable={false} decoding="async" />;
}
