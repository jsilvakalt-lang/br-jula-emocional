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

function Ala() {
  return (
    <g fill="var(--emo-nervios)" stroke={fg} strokeWidth="3" strokeLinejoin="round">
      <path d="M60 46C50 14 18 12 18 36C18 50 42 54 60 48z" />
      <path d="M60 50C48 54 26 56 30 70C34 82 54 78 60 56z" />
      <circle cx="34" cy="33" r="6" fill={card} strokeWidth="2.5" />
      <circle cx="42" cy="68" r="4" fill={card} strokeWidth="2.5" />
    </g>
  );
}

function Cono({ x, y, ancho, alto, color }: { x: number; y: number; ancho: number; alto: number; color: string }) {
  return (
    <g>
      <path d={`M${x - ancho / 2} ${y}h${ancho}L${x} ${y + alto}z`} fill="var(--emo-sorpresa)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
      <path d={`M${x - ancho / 4} ${y + 2}L${x + ancho / 8} ${y + alto * 0.55}`} stroke={fg} strokeWidth="2" opacity="0.4" fill="none" />
      <circle cx={x} cy={y - 2} r={ancho * 0.46} fill={color} stroke={fg} strokeWidth="3" />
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
      return <path d="M68 12A32 32 0 1 0 90 66A26 26 0 0 1 68 12z" fill="var(--emo-calma)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />;
    case "miedo":
      return <>
        <path d="M30 76q-2-30 14-40q16-8 32 0q16 10 14 40q-4-6-8 0t-8 0-8 0-8 0-8 0-8 0z" fill="var(--emo-miedo)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
        <circle cx="50" cy="52" r="7" fill={card} stroke={fg} strokeWidth="2.5" /><circle cx="70" cy="52" r="7" fill={card} stroke={fg} strokeWidth="2.5" />
        <circle cx="51" cy="53" r="3" fill={fg} /><circle cx="71" cy="53" r="3" fill={fg} />
      </>;
    case "sorpresa":
      return <>
        <rect x="38" y="42" width="44" height="34" rx="3" fill="var(--emo-sorpresa)" stroke={fg} strokeWidth="3" />
        <rect x="34" y="33" width="52" height="12" rx="3" fill="var(--emo-sorpresa)" stroke={fg} strokeWidth="3" />
        <rect x="56" y="33" width="8" height="43" fill="var(--emo-alegria)" stroke={fg} strokeWidth="2.5" />
        <g fill="var(--emo-alegria)" stroke={fg} strokeWidth="2.5"><ellipse cx="51" cy="27" rx="9" ry="6" transform="rotate(-20 51 27)" /><ellipse cx="69" cy="27" rx="9" ry="6" transform="rotate(20 69 27)" /></g>
      </>;
    case "verguenza":
      return <>
        <g fill="var(--emo-asco)" stroke={fg} strokeWidth="3" strokeLinejoin="round">
          <path d="M96 64l12 4-12 5z" />
          <rect x="78" y="62" width="14" height="20" rx="7" />
          <rect x="50" y="62" width="14" height="20" rx="7" />
          <rect x="30" y="50" width="26" height="18" rx="9" />
          <circle cx="24" cy="54" r="12" />
        </g>
        <path d="M34 70C34 42 50 30 68 30C88 30 100 46 100 70z" fill="var(--emo-calma)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
        <g fill="none" stroke={fg} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"><path d="M67 40l10 6v11l-10 6-10-6V46z" /><path d="M57 46l-9-4M77 46l11-4M67 63v7" /></g>
        <ellipse cx="17" cy="59" rx="4" ry="3" fill="var(--emo-verguenza)" /><ellipse cx="31" cy="59" rx="4" ry="3" fill="var(--emo-verguenza)" />
        <circle cx="19" cy="52" r="1.8" fill={fg} /><circle cx="29" cy="52" r="1.8" fill={fg} />
        <path d="M20 63q4-3 8 0" fill="none" stroke={fg} strokeWidth="2" strokeLinecap="round" />
      </>;
    case "frustracion":
      return <>
        <path d="M30 44L38 26L56 20L72 24L90 34L92 54L82 70L62 76L44 70L32 60z" fill={card} stroke={fg} strokeWidth="3" strokeLinejoin="round" />
        <g fill="var(--emo-frustracion)" opacity="0.55"><path d="M38 26L56 20L54 42L40 28z" /><path d="M72 24L90 34L80 52L64 44z" /><path d="M44 70L58 56L76 62L62 76z" /><path d="M32 60L32 52L50 48L48 58z" /></g>
        <g fill="none" stroke={fg} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" opacity="0.8"><path d="M40 28L54 42L48 58" /><path d="M72 26L64 44L80 52" /><path d="M54 70L58 56L76 62" /><path d="M32 52L50 48" /><path d="M84 36L72 40" /></g>
      </>;
    case "nervios":
      return <>
        <Ala />
        <g transform="translate(120 0) scale(-1 1)"><Ala /></g>
        <rect x="56" y="34" width="8" height="38" rx="4" fill={fg} />
        <g fill="none" stroke={fg} strokeWidth="2.5" strokeLinecap="round"><path d="M58 35q-4-14-12-18" /><path d="M62 35q4-14 12-18" /></g>
        <circle cx="46" cy="17" r="2.5" fill={fg} /><circle cx="74" cy="17" r="2.5" fill={fg} />
      </>;
    case "asco":
      return <>
        <path d="M60 30C48 20 26 28 28 50C30 68 46 80 60 74C74 80 90 68 92 50C94 28 72 20 60 30z" fill="var(--emo-asco)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
        <path d="M60 30q0-10 7-15" fill="none" stroke={fg} strokeWidth="3" strokeLinecap="round" />
        <path d="M64 20q10-8 18 0q-8 8-18 0z" fill="var(--emo-calma)" stroke={fg} strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="42" cy="46" r="3" fill={fg} opacity="0.2" /><circle cx="46" cy="62" r="2.2" fill={fg} opacity="0.2" />
        <ellipse cx="78" cy="56" rx="6" ry="4.5" fill={fg} />
        <path d="M78 54q10-4 8-18" fill="none" stroke={fg} strokeWidth="10" strokeLinecap="round" />
        <path d="M78 54q10-4 8-18" fill="none" stroke="var(--emo-frustracion)" strokeWidth="6" strokeLinecap="round" />
        <circle cx="84" cy="32" r="1.6" fill={fg} /><circle cx="89" cy="33" r="1.6" fill={fg} />
      </>;
    case "envidia":
      return <>
        <Cono x={82} y={56} ancho={26} alto={30} color="var(--emo-verguenza)" />
        <circle cx="82" cy="33" r="11" fill="var(--emo-alegria)" stroke={fg} strokeWidth="3" />
        <circle cx="82" cy="19" r="9" fill="var(--emo-calma)" stroke={fg} strokeWidth="3" />
        <Cono x={38} y={60} ancho={20} alto={26} color="var(--emo-orgullo)" />
      </>;
    case "orgullo":
      return <>
        <g fill="none" stroke={fg} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M44 24h-8q-6 0-6 8q0 10 14 12" /><path d="M76 24h8q6 0 6 8q0 10-14 12" /></g>
        <path d="M44 16h32v20q0 20-16 22q-16-2-16-22z" fill="var(--emo-alegria)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
        <rect x="56" y="58" width="8" height="10" fill="var(--emo-alegria)" stroke={fg} strokeWidth="3" />
        <rect x="42" y="68" width="36" height="9" rx="3" fill="var(--emo-orgullo)" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
      </>;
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
