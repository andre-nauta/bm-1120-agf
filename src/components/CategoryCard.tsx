import { Link } from "react-router-dom";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type CategoryCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  to?: string;
  topics?: string[];
  badge?: string;
  actionLabel?: string;
};

export function CategoryCard({
  title,
  description,
  icon: Icon,
  color,
  bgColor,
  to,
  topics = [],
  badge,
  actionLabel = "Bekijk categorie",
}: CategoryCardProps) {
  const card = (
    <Card
      className={cn(
        "h-full rounded-2xl border bg-card shadow-sm transition-all duration-200",
        to && "group-hover:-translate-y-1 group-hover:shadow-lg",
      )}
      style={{ borderTopColor: color, borderTopWidth: 4 }}
    >
      <CardContent className="flex h-full flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
            style={{ backgroundColor: bgColor, color }}
          >
            <Icon className="h-6 w-6" />
          </div>
          {badge && (
            <span
              className="rounded-full px-3 py-1 text-xs font-bold"
              style={{ backgroundColor: bgColor, color }}
            >
              {badge}
            </span>
          )}
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-extrabold tracking-tight">{title}</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
        {topics.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <li
                key={topic}
                className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
              >
                {topic}
              </li>
            ))}
          </ul>
        )}
        <div
          className={cn(
            "mt-auto flex items-center gap-2 pt-2 text-sm font-bold",
            !to && "text-muted-foreground",
          )}
          style={to ? { color } : undefined}
        >
          {to ? actionLabel : "Wordt verder uitgewerkt"}
          {to && (
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          )}
        </div>
      </CardContent>
    </Card>
  );

  if (!to) {
    return card;
  }

  return (
    <Link
      to={to}
      className="group block h-full rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      {card}
    </Link>
  );
}
