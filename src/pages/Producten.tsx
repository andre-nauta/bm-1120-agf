import { Apple, Construction, Leaf, Truck, ShieldCheck, ThermometerSnowflake } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const SECTION_COLOR = "hsl(160 60% 42%)";

const categorieen = [
  {
    title: "Seizoenskalender",
    description: "Welke groenten en fruit zijn er per seizoen verkrijgbaar?",
    icon: Leaf,
  },
  {
    title: "Leveranciers",
    description: "Overzicht van onze vaste leveranciers en contactgegevens.",
    icon: Truck,
  },
  {
    title: "Kwaliteitseisen",
    description: "Waar moeten AGF-producten aan voldoen bij binnenkomst?",
    icon: ShieldCheck,
  },
  {
    title: "Bewaaradvies",
    description: "Optimale temperatuur en bewaaromstandigheden per productgroep.",
    icon: ThermometerSnowflake,
  },
];

export default function Producten() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-6 animate-fade-in">
      {/* Pagina header */}
      <div className="flex items-start gap-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${SECTION_COLOR} / 0.1`, color: SECTION_COLOR }}
        >
          <Apple className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold tracking-tight">Producten</h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Alles over ons AGF-assortiment: seizoensinformatie, leveranciers, kwaliteitseisen
            en bewaaradvies.
          </p>
        </div>
      </div>

      {/* Categorie tegels */}
      <div className="grid gap-4 sm:grid-cols-2">
        {categorieen.map(({ title, description, icon: Icon }) => (
          <Card
            key={title}
            className="transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 cursor-pointer"
            style={{ borderLeftColor: SECTION_COLOR, borderLeftWidth: 3 }}
          >
            <CardContent className="flex items-start gap-4 p-5">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: `${SECTION_COLOR} / 0.1`, color: SECTION_COLOR }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h2 className="font-bold text-sm">{title}</h2>
                <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
                <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground italic pt-1">
                  <Construction className="h-3 w-3" />
                  Wordt verder uitgewerkt
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
