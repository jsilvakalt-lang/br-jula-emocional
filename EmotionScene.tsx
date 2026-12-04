import type { ReactNode } from "react";
import { emociones, type EmocionId } from "@/lib/emociones";

const fg = "var(--foreground)";
const card = "var(--card)";

/** Contorno limpio para formas que se superponen: primero se dibuja el borde grueso y luego el relleno encima. */
function Forma({ fill, children }: { fill: string; children: ReactNode }) {
  return (
    <>
      <g fill={fg} stroke={fg} strokeWidth="5" strokeLinejoin="round">{children}</g>
      <g fill={fill} stroke="none">{children}</g>
    </>
  );
}

function Mariposa({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g fill="var(--emo-ansiedad)" stroke={fg} strokeWidth={2.5 / s} strokeLinejoin="round">
        <ellipse cx="-11" cy="-6" rx="11" ry="9" transform="rotate(-20 -11 -6)" />
        <ellipse cx="11" cy="-6" rx="11" ry="9" transform="rotate(20 11 -6)" />
        <ellipse cx="-8" cy="8" rx="8" ry="7" transform="rotate(20 -8 8)" />
        <ellipse cx="8" cy="8" rx="8" ry="7" transform="rotate(-20 8 8)" />
      </g>
      <ellipse cx="0" cy="1" rx="2.6" ry="11" fill={fg} />
      <path d="M0 -9q-3-8-7-9M0 -9q3-8 7-9" fill="none" stroke={fg} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

function escena(id: EmocionId): ReactNode {
  switch (id) {
    case "alegria":
      return <>
        <g stroke={fg} strokeWidth="3.5" strokeLinecap="round">{Array.from({ length: 8 }, (_, i) => <line key={i} x1="60" y1="9" x2="60" y2="18" transform={`rotate(${i * 45} 60 45)`} />)}</g>
        <circle cx="60" cy="45" r="17" fill="var(--emo-alegria)" stroke={fg} strokeWidth="3" />
        <path d="M53 42q3-4 6 0M63 42q3-4 6 0M53 50q7 7 14 0" fill="none" stroke={fg} strokeWidth="2.5" strokeLinecap="round" />
      </>;
    case "tristeza":
      return <>
        <Forma fill="var(--emo-tristeza)"><circle cx="44" cy="38" r="13" /><circle cx="62" cy="31" r="17" /><circle cx="80" cy="39" r="12" /><rect x="44" y="38" width="36" height="13" /></Forma>
        <g fill="var(--emo-tristeza)" stroke={fg} strokeWidth="2.5" strokeLinejoin="round"><path d="M48 62q-5 8 0 11q5-3 0-11z" /><path d="M64 64q-5 8 0 11q5-3 0-11z" /><path d="M80 60q-5 8 0 11q5-3 0-11z" /></g>
      </>;
    case "enojo":
      return <>
        <path d="M24 80 46 42h28l22 38z" fill="var(--emo-enojo)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
        <path d="M50 42q-8-16 4-26q2 9 8 6q2-6 8-8q8 14-2 28z" fill="var(--emo-frustracion)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
        <path d="M60 78V64M52 78l-2-10M68 78l2-10" stroke={fg} strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      </>;
    case "calma":
      return <>
        <path d="M68 16A27 27 0 1 0 86 64A22 22 0 0 1 68 16z" fill="var(--emo-calma)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
        <g stroke={fg} strokeWidth="2.5" strokeLinecap="round"><path d="M92 24v8M88 28h8" /><path d="M20 30v6M17 33h6" /><path d="M96 58v6M93 61h6" /></g>
        <path d="M14 80q12-6 24 0t24 0 24 0 24 0" fill="none" stroke={fg} strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      </>;
    case "miedo":
      return <>
        <path d="M30 76q-2-30 14-40q16-8 32 0q16 10 14 40q-4-6-8 0t-8 0-8 0-8 0-8 0-8 0z" fill="var(--emo-miedo)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="50" cy="52" r="7" fill={card} stroke={fg} strokeWidth="2.5" /><circle cx="70" cy="52" r="7" fill={card} stroke={fg} strokeWidth="2.5" />
        <circle cx="51" cy="53" r="3" fill={fg} /><circle cx="71" cy="53" r="3" fill={fg} />
        <path d="M24 26l3 4M96 22l-3 5" stroke={fg} strokeWidth="2.5" strokeLinecap="round" />
      </>;
    case "sorpresa":
      return <>
        <rect x="38" y="42" width="44" height="34" rx="3" fill="var(--emo-sorpresa)" stroke={fg} strokeWidth="3" />
        <rect x="34" y="33" width="52" height="12" rx="3" fill="var(--emo-sorpresa)" stroke={fg} strokeWidth="3" />
        <rect x="56" y="33" width="8" height="43" fill="var(--emo-alegria)" stroke={fg} strokeWidth="2.5" />
        <g fill="var(--emo-alegria)" stroke={fg} strokeWidth="2.5"><ellipse cx="51" cy="27" rx="9" ry="6" transform="rotate(-20 51 27)" /><ellipse cx="69" cy="27" rx="9" ry="6" transform="rotate(20 69 27)" /></g>
        <g fill={fg}><path d="M20 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" /><path d="M98 24l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" /><path d="M96 64l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" /></g>
      </>;
    case "verguenza":
      return <>
        <path d="M34 72a26 26 0 0 1 52 0z" fill="var(--emo-verguenza)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
        <path d="M60 46v26M47 54l5 18M73 54l-5 18" stroke={fg} strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.6" />
        <circle cx="30" cy="66" r="9" fill="var(--emo-verguenza)" stroke={fg} strokeWidth="3" />
        <circle cx="27" cy="64" r="1.6" fill={fg} /><circle cx="33" cy="64" r="1.6" fill={fg} />
        <ellipse cx="24" cy="69" rx="3" ry="2" fill="var(--blush)" /><ellipse cx="36" cy="69" rx="3" ry="2" fill="var(--blush)" />
        <path d="M10 76h100" stroke={fg} strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
      </>;
    case "frustracion":
      return <>
        <circle cx="56" cy="44" r="24" fill="var(--emo-frustracion)" stroke={fg} strokeWidth="3" />
        <g fill="none" stroke={fg} strokeWidth="2.5" strokeLinecap="round"><path d="M36 36q20-16 40 0" /><path d="M33 46q22-14 46 2" /><path d="M38 58q18-12 36 0" /><path d="M48 24q-6 22 6 40" /><path d="M64 22q8 20-2 42" /></g>
        <path d="M78 60q16 6 6 16q-10 6-26 0" fill="none" stroke={fg} strokeWidth="3" strokeLinecap="round" />
      </>;
    case "ansiedad":
      return <><Mariposa x={46} y={50} s={1.25} /><Mariposa x={92} y={26} s={0.8} /><Mariposa x={92} y={68} s={0.6} /></>;
  }
}

/** Pequeño dibujo propio de cada emoción para acompañar su explicación. */
export function EmotionScene({ id, className = "h-28 w-36" }: { id: EmocionId; className?: string }) {
  const nombre = emociones.find((e) => e.id === id)?.nombre ?? id;
  return (
    <svg viewBox="0 0 120 90" className={className} role="img" aria-label={`Dibujo de ${nombre}`} strokeLinecap="round" strokeLinejoin="round">
      {escena(id)}
    </svg>
  );
}
