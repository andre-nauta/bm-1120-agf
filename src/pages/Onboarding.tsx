import { useState } from "react";
import {
  CalendarDays,
  GraduationCap,
  HelpCircle,
  Monitor,
  SearchX,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { WikiSearch } from "@/components/WikiSearch";
import { WikiCategoryAccordion, type WikiCategory } from "@/components/WikiCategoryAccordion";
import { Card, CardContent } from "@/components/ui/card";
import { matchesSearch } from "@/lib/search";

const ORANGE = "hsl(28 85% 45%)";
const ORANGE_BG = "hsl(28 85% 45% / 0.12)";

const categories: WikiCategory[] = [
  {
    id: "eerste-week",
    title: "Je eerste week",
    description: "Zo ziet een goede start op de AGF-afdeling eruit.",
    icon: CalendarDays,
    color: ORANGE,
    bgColor: ORANGE_BG,
    topics: ["Welkom", "Meelopen", "Eerste taken"],
    items: [
      "Dag 1: welkom, rondleiding en kennismaking met het team.",
      "Dag 2–3: meelopen met een ervaren collega.",
      "Dag 4–5: eerste taken uitvoeren met ondersteuning van het team.",
    ],
  },
  {
    id: "team",
    title: "Team & contacten",
    description: "Wie is wie en bij wie kun je met je vraag terecht?",
    icon: Users,
    color: "hsl(217 75% 48%)",
    bgColor: "hsl(217 75% 48% / 0.12)",
    topics: ["Leidinggevende", "Collega’s", "HR"],
    items: [
      "Afdelingsmanager AGF: voor afdelingszaken en planningen.",
      "Vaste collega’s en je buddy: voor vragen tijdens het werk.",
      "HR-contactpersoon: voor contractuele en personele zaken.",
    ],
  },
  {
    id: "systemen",
    title: "Systemen & tools",
    description: "De systemen die je nodig hebt en waar je toegang voor regelt.",
    icon: Monitor,
    color: "hsl(262 60% 50%)",
    bgColor: "hsl(262 60% 50% / 0.12)",
    topics: ["Kassa", "KPI", "Bestellen", "Rooster"],
    items: [
      "Kassa en pinsysteem: vraag de uitleg tijdens je eerste werkdiensten.",
      "KPI-dashboard: voor de registratie en opvolging van afdelingsresultaten.",
      "Bestelsysteem: voor bestellingen en leveringen.",
      "Rooster-app: voor je werkrooster en roosterzaken.",
    ],
  },
  {
    id: "faq",
    title: "Veelgestelde vragen",
    description: "Snelle antwoorden op vragen van nieuwe medewerkers.",
    icon: HelpCircle,
    color: "hsl(158 64% 32%)",
    bgColor: "hsl(158 64% 32% / 0.12)",
    topics: ["Vrij", "Werkkleding", "Ziek melden"],
    items: [
      "Vrij vragen: raadpleeg de rooster-app en de afspraken van je leidinggevende.",
      "Werkkleding: vraag bij de start waar en wanneer je dit ophaalt.",
      "Ziek melden: volg de vaste winkelprocedure en warn de juiste verantwoordelijke.",
    ],
  },
];

export default function Onboarding() {
  const [query, setQuery] = useState("");
  const filteredCategories = categories.filter((category) =>
    matchesSearch(query, [
      category.title,
      category.description,
      ...category.topics,
      ...(category.items ?? []),
    ]),
  );

  return (
    <div className="container mx-auto max-w-5xl animate-fade-in space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader
        eyebrow="Wiki · Nieuwe medewerkers"
        title="Onboarding"
        description="Welkom! Open een categorie voor informatie over je eerste week, het team, systemen en veelgestelde vragen."
        icon={GraduationCap}
        color={ORANGE}
        bgColor={ORANGE_BG}
      />
      <WikiSearch
        value={query}
        onChange={setQuery}
        placeholder="Zoek in onboarding…"
        label="Zoeken in onboarding"
      />
      {filteredCategories.length > 0 ? (
        <WikiCategoryAccordion categories={filteredCategories} />
      ) : (
        <Card className="rounded-2xl border-dashed">
          <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
            <SearchX className="h-9 w-9 text-muted-foreground" />
            <div className="space-y-1">
              <h2 className="font-display text-lg font-extrabold">Geen antwoord gevonden</h2>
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
      <Card className="rounded-2xl border-primary/20 bg-primary/5">
        <CardContent className="flex items-start gap-4 p-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Users className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-lg font-extrabold">Vraag het je buddy</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Staat je vraag er niet tussen? Vraag je buddy of leidinggevende. Samen maken we deze
              wiki steeds completer.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
