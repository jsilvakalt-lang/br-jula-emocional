import { useEffect, useState } from "react";
import { Card, btnGhost } from "@/components/app/ui";
import { EmotionFace } from "@/components/app/EmotionFace";
import { emociones, type Edad } from "@/lib/emociones";

const crear = () => {
  const seis = [...emociones].sort(() => Math.random() - 0.5).slice(0, 6);
  return [...seis, ...seis].map((e, i) => ({ ...e, k: i })).sort(() => Math.random() - 0.5);
};

export function Memoria({ edad }: { edad: Edad }) {
  const [cartas, setCartas] = useState(() => emociones.slice(0, 6).flatMap((e, i) => [{ ...e, k: i }, { ...e, k: i + 6 }]));
  const [abiertas, setAbiertas] = useState<number[]>([]);
  const [listas, setListas] = useState<string[]>([]);
  useEffect(() => { setCartas(crear()); }, []);
  const tocar = (i: number) => {
    if (abiertas.length === 2 || abiertas.includes(i) || listas.includes(cartas[i]!.id)) return;
    const a = [...abiertas, i]; setAbiertas(a);
    if (a.length === 2) setTimeout(() => { if (cartas[a[0]!]!.id === cartas[a[1]!]!.id) setListas((l) => [...l, cartas[a[0]!]!.id]); setAbiertas([]); }, 800);
  };
  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted-foreground">Encuentra los pares de emociones · {listas.length}/6{listas.length === 6 && " · ¡Muy bien!"}</p><button onClick={() => { setCartas(crear()); setListas([]); setAbiertas([]); }} className={btnGhost}>Nuevo juego</button></div>
      <div className="mx-auto grid max-w-xl grid-cols-3 gap-3 sm:grid-cols-4">
        {cartas.map((c, i) => {
          const vista = abiertas.includes(i) || listas.includes(c.id);
          return <button key={c.k} aria-label={vista ? c.nombre : "Carta boca abajo"} onClick={() => tocar(i)} className={`flex aspect-square flex-col items-center justify-center rounded-2xl transition ${vista ? c.fondo : "bg-primary hover:opacity-90"}`}>{vista ? <><EmotionFace id={c.id} sobrio={edad === "adolescentes"} className="h-12 w-12 sm:h-14 sm:w-14" /><span className="mt-1 text-xs">{c.nombre}</span></> : <span className="font-display text-2xl text-primary-foreground">R</span>}</button>;
        })}
      </div>
    </Card>
  );
}
