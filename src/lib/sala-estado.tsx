import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { colorPorDefecto, type EmocionId } from "@/lib/emociones";

/**
 * Estado compartido de la sala. Mientras la sala esté abierta, los colores que el
 * paciente elige para cada emoción se reutilizan en todas las actividades.
 */
type SalaEstado = {
  colores: Record<EmocionId, string>;
  colorDe: (id: EmocionId) => string;
  setColor: (id: EmocionId, token: string) => void;
  restablecerColores: () => void;
  hayColoresDistintos: boolean;
};

const Ctx = createContext<SalaEstado | null>(null);

export function SalaProvider({ children }: { children: ReactNode }) {
  const [colores, setColores] = useState<Record<EmocionId, string>>(colorPorDefecto);

  const setColor = useCallback((id: EmocionId, token: string) => setColores((c) => ({ ...c, [id]: token })), []);
  const restablecerColores = useCallback(() => setColores(colorPorDefecto), []);

  const valor = useMemo<SalaEstado>(() => ({
    colores,
    colorDe: (id) => colores[id],
    setColor,
    restablecerColores,
    hayColoresDistintos: (Object.keys(colores) as EmocionId[]).some((k) => colores[k] !== colorPorDefecto[k]),
  }), [colores, setColor, restablecerColores]);

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}

export function useSala(): SalaEstado {
  const c = useContext(Ctx);
  if (!c) throw new Error("useSala debe usarse dentro de SalaProvider");
  return c;
}
