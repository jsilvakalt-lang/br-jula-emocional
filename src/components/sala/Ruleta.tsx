import { useRef, useState } from "react";
import { RotateCw } from "lucide-react";
import { Card, btn } from "@/components/app/ui";
import { EmotionFace } from "@/components/app/EmotionFace";
import { emociones, preguntaRuleta, type Edad, type Emocion } from "@/lib/emociones";

export function Ruleta({ rol, edad }: { rol: string; edad: Edad }) {
  const [giro, setGiro] = useState(0);
  const [girando, setGirando] = useState(false);
  const [resultado, setResultado] = useState<Emocion | null>(null);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);
  const n = emociones.length; const paso = 360 / n;
  const fondo = `conic-gradient(${emociones.map((e, i) => `var(--emo-${e.id}) ${i * paso}deg ${(i + 1) * paso}deg`).join(",")})`;
  const girar = () => {
    if (girando) return;
    const nuevo = giro + 1440 + Math.random() * 360;
    setGiro(nuevo); setResultado(null); setGirando(true);
    clearTimeout(t.current);
    t.current = setTimeout(() => {
      const ang = (360 - (nuevo % 360)) % 360;
      setResultado(emociones[Math.floor(ang / paso) % n]!); setGirando(false);
    }, 3100);
  };
  return (
    <Card className="flex flex-col items-center gap-8 py-10 md:flex-row md:justify-center md:gap-14">
      <div className="relative">
        <div className="absolute -top-2 left-1/2 z-10 h-0 w-0 -translate-x-1/2 border-x-[12px] border-t-[22px] border-x-transparent border-t-foreground" />
        <div className="relative h-72 w-72 rounded-full border-[6px] border-card shadow-soft transition-transform duration-[3000ms] ease-out sm:h-80 sm:w-80" style={{ background: fondo, transform: `rotate(${giro}deg)` }}>
          {emociones.map((e, i) => {
            const a = ((i * paso + paso / 2) * Math.PI) / 180;
            // La posición se centra solo con el estilo en línea: antes también había clases -translate-*, que desplazaban cada cara dos veces.
            return <div key={e.id} className="absolute h-10 w-10 rounded-full bg-card/80 p-0.5 shadow-soft sm:h-12 sm:w-12" style={{ left: `${50 + 36 * Math.sin(a)}%`, top: `${50 - 36 * Math.cos(a)}%`, transform: `translate(-50%,-50%) rotate(${i * paso + paso / 2}deg)` }}><EmotionFace id={e.id} sobrio={edad === "adolescentes"} className="h-full w-full" /></div>;
          })}
          <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-card bg-primary" />
        </div>
      </div>
      <div className="flex max-w-xs flex-col items-center text-center md:items-start md:text-left">
        {resultado ? (
          <div className="animate-in fade-in zoom-in-95">
            <div className={`inline-flex items-center gap-3 rounded-2xl ${resultado.fondo} px-4 py-3`}><EmotionFace id={resultado.id} className="h-14 w-14" sobrio={edad === "adolescentes"} /><span className="font-display text-2xl">{resultado.nombre}</span></div>
            <p className="mt-4 font-display text-xl leading-snug">{preguntaRuleta[edad](resultado.nombre)}</p>
          </div>
        ) : <p className="font-display text-xl text-muted-foreground">{girando ? "Girando…" : "Gira la ruleta para elegir una emoción al azar."}</p>}
        <button onClick={girar} disabled={girando} className={`${btn} mt-6 disabled:opacity-50`}><RotateCw className="h-4 w-4" />{resultado ? "Volver a girar" : "Girar"} ({rol})</button>
      </div>
    </Card>
  );
}
