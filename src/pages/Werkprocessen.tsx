import { useState } from "react";
import {
  ClipboardList,
  LayoutGrid,
  Package,
  Recycle,
  SearchX,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { WikiSearch } from "@/components/WikiSearch";
import { WikiCategoryAccordion, type WikiCategory } from "@/components/WikiCategoryAccordion";
import { Card, CardContent } from "@/components/ui/card";
import { matchesSearch } from "@/lib/search";

const BLUE = "hsl(217 75% 48%)";
const BLUE_BG = "hsl(217 75% 48% / 0.12)";

const categories: WikiCategory[] = [
  {
    id: "flessenband",
    title: "Flessenband",
    description: "Alles over flesjes sorteren, veilig werken en wat je bij een storing doet.",
    icon: Recycle,
    color: "hsl(174 65% 35%)",
    bgColor: "hsl(174 65% 35% / 0.12)",
    topics: ["Flesjes sorteren", "Storingen & hulp", "Veilig werken"],
    emptyMessage:
      "De winkelpecifieke instructies voor sorteren en storingen worden toegevoegd. Gebruik tot die tijd de bestaande handleiding op de afdeling.",
  },
  {
    id: "orderverwerking",
    title: "Orderverwerking",
    description: "Zo controleer je binnenkomende orders en leveringen.",
    icon: Package,
    color: BLUE,
    bgColor: BLUE_BG,
    topics: ["Orders", "Leveringen", "Afwijkingen"],
    numbered: true,
    items: [
      "Controleer de binnenkomende order op product, aantal en leverdatum.",
      "Controleer de levering op juistheid, kwaliteit en temperatuur.",
      "Registreer afwijkingen direct volgens de afdelingsprocedure.",
    ],
  },
  {
    id: "kwaliteitscontrole",
    title: "Kwaliteitscontrole",
    description: "Beoordeel producten consequent en leg afwijkingen vast.",
    icon: ShieldCheck,
    color: "hsl(158 64% 32%)",
    bgColor: "hsl(158 64% 32% / 0.12)",
    topics: ["Visuele controle", "Temperatuur", "Registratie"],
    numbered: true,
    items: [
      "Bekijk producten visueel op frisheid, schade en rijpheid.",
      "Meet waar nodig de temperatuur en controleer de verpakking.",
      "Leg de uitslag en eventuele afwijkingen vast.",
    ],
  },
  {
    id: "presentatie",
    title: "Presentatie & schapping",
    description: "Maak de afdeling aantrekkelijk, overzichtelijk en klaar voor de klant.",
    icon: LayoutGrid,
    color: "hsl(28 85% 45%)",
    bgColor: "hsl(28 85% 45% / 0.12)",
    topics: ["Planogram", "FIFO", "Prijzen & labels"],
    numbered: true,
    items: [
      "Vul het schap volgens het geldende presentatieplan.",
      "Zet de oudste producten volgens FIFO vooraan.",
      "Controleer prijzen en labels en zorg voor een nette, aantrekkelijke presentatie.",
    ],
  },
  {
    id: "derving",
    title: "Derving registreren",
    description: "Registreer derving op het juiste moment met de juiste oorzaak.",
    icon: ClipboardList,
    color: "hsl(0 65% 50%)",
    bgColor: "hsl(0 65% 50% / 0.12)",
    topics: ["Vaststellen", "KPI-systeem", "Oorzaakcode"],
    numbered: true,
    items: [
      "Stel vast welke producten niet meer verkocht kunnen worden.",
      "Registreer de derving in het KPI-systeem.",
      "Kies de juiste oorzaakcode en volg de afdelingsafspraak.",
    ],
  },
];

export default function Werkprocessen() {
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
        eyebrow="Wiki · Werkprocessen"
        title="Werkprocessen"
        description="Tik op een categorie voor stappen, werkinstructies en hulp bij veelvoorkomende taken."
        icon={ClipboardList}
        color={BLUE}
        bgColor={BLUE_BG}
      />
      <WikiSearch
        value={query}
        onChange={setQuery}
        placeholder="Zoek een proces of onderwerp…"
        label="Zoeken in werkprocessen"
      />
      {filteredCategories.length > 0 ? (
        <WikiCategoryAccordion categories={filteredCategories} />
      ) : (
        <Card className="rounded-2xl border-dashed">
          <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
            <SearchX className="h-9 w-9 text-muted-foreground" />
            <div className="space-y-1">
              <h2 className="font-display text-lg font-extrabold">Geen proces gevonden</h2>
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
