import type { ReactNode } from "react";
import { emociones, type EmocionId } from "@/lib/emociones";

const fg = "var(--foreground)";
const card = "var(--card)";

function rasgos(id: EmocionId): ReactNode {
  switch (id) {
    case "alegria":
      return <><path d="M31 46q6-7 12 0M57 46q6-7 12 0" /><path d="M33 60q17 20 34 0z" fill={card} /></>;
    case "tristeza":
      return <><path d="M30 42 42 37M70 42 58 37" /><circle cx="38" cy="50" r="3" fill={fg} stroke="none" /><circle cx="62" cy="50" r="3" fill={fg} stroke="none" /><path d="M38 72q12-10 24 0" /><path d="M64 56q-4 6 0 8q4-2 0-8z" fill="var(--emo-tristeza)" strokeWidth="2" /></>;
    case "enojo":
      return <><path d="M29 36 44 43M71 36 56 43" /><circle cx="38" cy="50" r="3" fill={fg} stroke="none" /><circle cx="62" cy="50" r="3" fill={fg} stroke="none" /><path d="M37 71q13-8 26 0" /></>;
    case "calma":
      return <><path d="M31 47q6 5 12 0M57 47q6 5 12 0" /><path d="M40 63q10 7 20 0" /></>;
    case "miedo":
      return <><path d="M30 35q6-5 12-2M70 35q-6-5-12-2" /><circle cx="38" cy="48" r="6.5" fill={card} /><circle cx="62" cy="48" r="6.5" fill={card} /><circle cx="38" cy="49" r="2.5" fill={fg} stroke="none" /><circle cx="62" cy="49" r="2.5" fill={fg} stroke="none" /><path d="M37 70q4-4 8 0t8 0 8 0" /></>;
    case "sorpresa":
      return <><path d="M30 33q7-6 14 0M56 33q7-6 14 0" /><circle cx="38" cy="46" r="4" fill={fg} stroke="none" /><circle cx="62" cy="46" r="4" fill={fg} stroke="none" /><ellipse cx="50" cy="68" rx="6" ry="8" fill={fg} /></>;
    case "verguenza":
      return <><path d="M30 44h14M56 44h14" /><circle cx="38" cy="52" r="3" fill={fg} stroke="none" /><circle cx="62" cy="52" r="3" fill={fg} stroke="none" /><path d="M41 71q9-8 18 0" /></>;
    case "frustracion":
      return <><path d="M31 42 42 47 31 52M69 42 58 47 69 52" /><path d="M35 69l5-4 5 4 5-4 5 4 5-4 5 4" /></>;
    case "nervios":
      return <><path d="M30 39 42 36M70 39 58 36" /><circle cx="38" cy="48" r="3.5" fill={fg} stroke="none" /><circle cx="62" cy="48" r="3.5" fill={fg} stroke="none" /><path d="M38 68q3-3 6 0t6 0 6 0 6 0" /><path d="M78 26q-5 8 0 11q5-3 0-11z" fill="var(--emo-tristeza)" strokeWidth="2" /></>;
    case "asco":
      return <><path d="M30 44h13M57 44h13" /><path d="M47 52q3 3 6 0" /><path d="M33 65q4 5 8 0t8 0t8 0t8 0" /><path d="M52 69v7q0 6 6 6t6-6v-7z" fill="var(--emo-verguenza)" /></>;
    case "envidia":
      return <><path d="M29 39 43 43M71 39 57 43" /><ellipse cx="38" cy="50" rx="6.5" ry="5" fill={card} /><ellipse cx="62" cy="50" rx="6.5" ry="5" fill={card} /><circle cx="42" cy="50" r="2.6" fill={fg} stroke="none" /><circle cx="66" cy="50" r="2.6" fill={fg} stroke="none" /><path d="M39 69q9-1 14 0t8-4" /></>;
    case "orgullo":
      return <><path d="M30 38q7-5 14 0M56 38q7-5 14 0" /><circle cx="38" cy="49" r="3.5" fill={fg} stroke="none" /><circle cx="62" cy="49" r="3.5" fill={fg} stroke="none" /><path d="M35 63q15 13 30 0" /></>;
  }
}

const sonrojo: Partial<Record<EmocionId, number>> = { alegria: 0.7, calma: 0.5, verguenza: 1.6 };

/** Ilustración propia de cada emoción. `sobrio` ofrece una versión más adulta para adolescentes. */
export function EmotionFace({ id, className = "h-20 w-20", sobrio = false }: { id: EmocionId; className?: string; sobrio?: boolean }) {
  const nombre = emociones.find((e) => e.id === id)?.nombre ?? id;
  const blush = sonrojo[id];
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label={nombre}>
      <circle cx="50" cy="52" r="40" fill={`var(--emo-${id})`} stroke={sobrio ? fg : "none"} strokeOpacity="0.15" strokeWidth="2" />
      {blush && (!sobrio || id === "verguenza") && <><ellipse cx="27" cy="60" rx={6 * blush} ry={3.5 * blush} fill={id === "verguenza" ? "var(--ink-3)" : "var(--blush)"} fillOpacity={id === "verguenza" ? 0.5 : 1} /><ellipse cx="73" cy="60" rx={6 * blush} ry={3.5 * blush} fill={id === "verguenza" ? "var(--ink-3)" : "var(--blush)"} fillOpacity={id === "verguenza" ? 0.5 : 1} /></>}
      <g fill="none" stroke={fg} strokeWidth={sobrio ? 2.5 : 3.5} strokeLinecap="round" strokeLinejoin="round">{rasgos(id)}</g>
    </svg>
  );
}
