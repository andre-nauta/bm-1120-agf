import type { LucideIcon } from "lucide-react";

type WikiSectionHeaderProps = {
  title: string;
  description?: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
};

export function WikiSectionHeader({
  title,
  description,
  icon: Icon,
  color,
  bgColor,
}: WikiSectionHeaderProps) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
        style={{ backgroundColor: bgColor, color }}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="space-y-1">
        <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h2>
        {description && (
          <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
}
