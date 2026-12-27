import { useState } from "react";
import {
  Apple,
  CalendarDays,
  MousePointerClick,
  SearchX,
  ShieldCheck,
  ThermometerSnowflake,
  Truck,
} from "lucide-react";
import { CategoryCard } from "@/components/CategoryCard";
import { PageHeader } from "@/components/PageHeader";
import { WikiSearch } from "@/components/WikiSearch";
import { Card, CardContent } from "@/components/ui/card";
import { matchesSearch } from "@/lib/search";

const GREEN = "hsl(158 64% 32%)";
const GREEN_BG = "hsl(158 64% 32% / 0.12)";

const categories = [
  {
    title: "Goudrenet appels",
    description: "Herkennen, proeven, bewaren, bereiden en verkopen tijdens de aanbieding.",
    icon: Apple,
    color: "hsl(28 85% 45%)",
    bgColor: "hsl(38 92% 50% / 0.16)",
    to: "/producten/goudrenet",
    topics: ["Smaak", "Gerechten", "Winter", "Verkooptips"],
    badge: "28 dec–3 jan",
    actionLabel: "Bekijk de Goudrenet-pagina",
  },
  {
    title: "Seizoenskalender",
    description: "Ontdek welke groenten en fruit per seizoen beschikbaar zijn.",
    icon: CalendarDays,
    color: GREEN,
    bgColor: GREEN_BG,
    topics: ["Groente", "Fruit", "Beschikbaarheid"],
    badge: "Binnenkort",
  },
  {
    title: "Kwaliteitseisen",
    description: "Waar let je op bij binnenkomst, in de presentatie en bij derving?",
    icon: ShieldCheck,
    color: "hsl(217 75% 48%)",
    bgColor: "hsl(217 75% 48% / 0.12)",
    topics: ["Binnenkomst", "Presentatie", "Derving"],
    badge: "Binnenkort",
  },
  {
    title: "Bewaaradvies",
    description: "Praktische afspraken over temperatuur en bewaring per productgroep.",
    icon: ThermometerSnowflake,
    color: "hsl(190 75% 38%)",
    bgColor: "hsl(190 75% 38% / 0.12)",
    topics: ["Koelcel", "Temperatuur", "Productgroepen"],
    badge: "Binnenkort",
  },
  {
    title: "Leveranciers",
    description: "Contactgegevens en afspraken met onze vaste leveranciers.",
    icon: Truck,
    color: "hsl(262 60% 50%)",
    bgColor: "hsl(262 60% 50% / 0.12)",
    topics: ["Contacten", "Bestellen", "Leveringen"],
    badge: "Binnenkort",
  },
];

export default function Producten() {
  const [query, setQuery] = useState("");
  const filteredCategories = categories.filter((category) =>
    matchesSearch(query, [category.title, category.description, ...category.topics]),
  );

  return (
    <div className="container mx-auto max-w-6xl animate-fade-in space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader
        eyebrow="Wiki · Producten"
        title="Producten & kwaliteit"
        description="Kies een categorie voor productkennis, kwaliteitsafspraken en praktisch advies voor op de werkvloer."
        icon={Apple}
        color={GREEN}
        bgColor={GREEN_BG}
      />
      <WikiSearch
        value={query}
        onChange={setQuery}
        placeholder="Zoek een product of onderwerp…"
        label="Zoeken in producten en kwaliteit"
      />
      <div className="flex items-start gap-3 rounded-2xl bg-primary/10 p-4 text-sm leading-relaxed text-emerald-900">
        <MousePointerClick className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
        <p>
          <strong>Tik op een categorie.</strong> Actuele pagina’s openen direct; nieuwe onderdelen
          worden stap voor stap aangevuld.
        </p>
      </div>
      {filteredCategories.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((category) => (
            <CategoryCard key={category.title} {...category} />
          ))}
        </div>
      ) : (
        <Card className="rounded-2xl border-dashed">
          <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
            <SearchX className="h-9 w-9 text-muted-foreground" />
            <div className="space-y-1">
              <h2 className="font-display text-lg font-extrabold">Geen product gevonden</h2>
              <p className="text-sm text-muted-foreground">Probeer een andere zoekterm.</p>
            </div>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="min-h-11 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-primary-foreground"
            >
              Wis zoekopdracht
            </button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
