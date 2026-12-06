import { useId } from "react";
import { tintaDe, type Marca } from "@/lib/mapaCorporal";

/** Silueta de la figura humana (para dibujar, recortar y pintar encima). */
export function Cuerpo() {
  return <>
    <circle cx="100" cy="44" r="30" />
    <rect x="88" y="66" width="24" height="22" rx="8" />
    <rect x="58" y="84" width="84" height="132" rx="30" />
    <rect x="30" y="92" width="26" height="128" rx="13" transform="rotate(9 43 92)" />
    <rect x="144" y="92" width="26" height="128" rx="13" transform="rotate(-9 157 92)" />
    <rect x="63" y="190" width="34" height="182" rx="17" />
    <rect x="103" y="190" width="34" height="182" rx="17" />
    <ellipse cx="76" cy="374" rx="22" ry="10" />
    <ellipse cx="124" cy="374" rx="22" ry="10" />
  </>;
}

/** Trazos pintados; se usan tanto en la figura grande como en las miniaturas. */
export function Trazos({ marcas }: { marcas: Marca[] }) {
  return <>
    {marcas.map((m, i) => m.pts.length === 1
      ? <circle key={i} cx={m.pts[0]![0]} cy={m.pts[0]![1]} r={m.grosor / 2} fill={`var(${tintaDe(m.color)})`} />
      : <polyline key={i} points={m.pts.map((p) => p.join(",")).join(" ")} stroke={`var(${tintaDe(m.color)})`} strokeWidth={m.grosor} />)}
  </>;
}

/** Miniatura de lo que se pintó en un registro. */
export function CuerpoPintado({ marcas, className = "h-24 w-12" }: { marcas: Marca[]; className?: string }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 200 390" className={className} role="img" aria-label="Lo que se pintó en la figura">
      <defs><clipPath id={clip}><Cuerpo /></clipPath></defs>
      <g fill="var(--border)" stroke="var(--muted-foreground)" strokeOpacity="0.5" strokeWidth="5"><Cuerpo /></g>
      <g fill="var(--card)"><Cuerpo /></g>
      <g clipPath={`url(#${clip})`} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.8"><Trazos marcas={marcas} /></g>
    </svg>
  );
}
