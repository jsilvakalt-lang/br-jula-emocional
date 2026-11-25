import type { ReactNode } from "react";
import { Info } from "lucide-react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-border bg-card p-6 shadow-soft ${className}`}>{children}</div>;
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl text-foreground md:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Pill({ children, className = "bg-secondary" }: { children: ReactNode; className?: string }) {
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-secondary-foreground ${className}`}>{children}</span>;
}

export function PrototypeNotice({ text = "Prototipo visual con datos ficticios. Sin cuentas ni sincronización real todavía." }: { text?: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-muted px-4 py-2 text-xs text-muted-foreground">
      <Info className="h-4 w-4 shrink-0" /> {text}
    </div>
  );
}

export const btn = "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90";
export const btnGhost = "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted";
