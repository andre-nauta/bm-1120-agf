import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, type LucideIcon } from "lucide-react";

type PageHeaderProps = {
  title: string;
  description: string;
  eyebrow: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  backTo?: string;
  backLabel?: string;
  children?: ReactNode;
};

export function PageHeader({
  title,
  description,
  eyebrow,
  icon: Icon,
  color,
  bgColor,
  backTo,
  backLabel = "Terug",
  children,
}: PageHeaderProps) {
  return (
    <header className="space-y-5">
      {backTo && (
        <Link
          to={backTo}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Link>
      )}
      <div className="flex items-start gap-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
          style={{ backgroundColor: bgColor, color }}
        >
          <Icon className="h-7 w-7" />
        </div>
        <div className="min-w-0 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color }}>
            {eyebrow}
          </p>
          <h1 className="font-display text-3xl font-black tracking-tight sm:text-4xl">{title}</h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>
      </div>
      {children}
    </header>
  );
}
