import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Apple,
  ArrowRight,
  ClipboardList,
  GraduationCap,
  Recycle,
  SearchX,
  Sprout,
  Tag,
} from "lucide-react";
import { CategoryCard } from "@/components/CategoryCard";
import { WikiSearch } from "@/components/WikiSearch";
import { Card, CardContent } from "@/components/ui/card";
import { matchesSearch } from "@/lib/search";
import goudrenetImage from "@/assets/goudrenet.svg";

const sections = [
  {
    title: "Producten & kwaliteit",
    description: "Productkennis, seizoensinformatie, kwaliteit en praktisch bewaaradvies.",
    path: "/producten",
    icon: Apple,
    color: "hsl(158 64% 32%)",
    bgColor: "hsl(158 64% 32% / 0.12)",
    topics: ["Goudrenet", "Seizoen", "Kwaliteit", "Bewaren"],
  },
  {
    title: "Werkprocessen",
    description: "Stappen, werkinstructies en hulp bij veelvoorkomende taken en storingen.",
    path: "/werkprocessen",
    icon: ClipboardList,
    color: "hsl(217 75% 48%)",
    bgColor: "hsl(217 75% 48% / 0.12)",
    topics: ["Flessenband", "Kwaliteitcontrole", "Presentatie", "Derving"],
  },
  {
    title: "Onboarding",
    description: "Alles voor een goede start: je eerste week, het team, systemen en veelgestelde vragen.",
    path: "/onboarding",
    icon: GraduationCap,
    color: "hsl(28 85% 45%)",
    bgColor: "hsl(28 85% 45% / 0.12)",
    topics: ["Eerste week", "Team", "Systemen", "FAQ"],
  },
];

const quickLinks = [
  { label: "Goudrenet aanbieding", path: "/producten/goudrenet", icon: Tag },
  { label: "Naar de flessenband", path: "/werkprocessen#flessenband", icon: Recycle },
  { label: "Ik ben nieuw", path: "/onboarding", icon: GraduationCap },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const filteredSections = sections.filter((section) =>
    matchesSearch(query, [section.title, section.description, ...section.topics]),
  );
  const filteredQuickLinks = quickLinks.filter((link) => matchesSearch(query, [link.label]));

  return (
    <div className="container mx-auto max-w-6xl animate-fade-in space-y-5 px-4 py-6 sm:space-y-8 sm:px-6 sm:py-8">
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-emerald-800 via-emerald-700 to-emerald-600 p-6 text-white shadow-lg sm:p-8">
        <Apple className="absolute -right-10 -top-10 h-48 w-48 rotate-12 text-white/10" />
        <div className="relative space-y-4 sm:space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold">
            <Sprout className="h-4 w-4" />
            AGF wiki · Barendrecht
          </div>
          <div className="space-y-3">
            <h1 className="max-w-xl font-display text-3xl font-black leading-tight sm:text-4xl">
              Wat wil je vandaag weten?
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-emerald-50 sm:text-base">
              Zoek een product, proces of praktisch antwoord. Alles voor jouw werk, overzichtelijk
              bij elkaar.
            </p>
          </div>
          <WikiSearch
            value={query}
            onChange={setQuery}
            placeholder="Zoek bijvoorbeeld op Goudrenet of flessenband…"
            label="Zoeken in de medewerkerswiki"
          />
        </div>
      </section>

      <Link
        to="/producten/goudrenet"
        className="group block rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
      >
        <Card className="overflow-hidden rounded-3xl border-amber-200 bg-gradient-to-br from-amber-50 to-orange-100 transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-lg">
          <CardContent className="grid gap-5 p-5 sm:grid-cols-[1fr_150px] sm:items-center sm:p-6">
            <div className="space-y-3">
              <span className="inline-flex rounded-full bg-amber-200/70 px-3 py-1 text-xs font-bold text-amber-900">
                Aanbieding · 28 dec t/m 3 jan
              </span>
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-black text-amber-950">Goudrenet appels</h2>
                <p className="text-sm leading-relaxed text-amber-900">
                  Een stevige, friszure winterappel met veel aroma. Ontdek de smaak, bereidingen en
                  verkooptips.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-amber-800">
                Bekijk de Goudrenet-pagina
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
            <img
              src={goudrenetImage}
              alt="Goudrenetappels met een geelgouden schil en rode blos"
              width={640}
              height={420}
              className="h-44 w-full rounded-2xl object-cover shadow-sm sm:h-36 sm:w-36"
            />
          </CardContent>
        </Card>
      </Link>

      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">Categorieën</h2>
          <p className="text-sm text-muted-foreground">Tik op een blok om de informatie te openen.</p>
        </div>
        {filteredSections.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSections.map((section) => (
              <CategoryCard key={section.path} {...section} to={section.path} />
            ))}
          </div>
        ) : (
          <Card className="rounded-2xl border-dashed">
            <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
              <SearchX className="h-9 w-9 text-muted-foreground" />
              <div className="space-y-1">
                <h3 className="font-display text-lg font-extrabold">Niets gevonden</h3>
                <p className="text-sm text-muted-foreground">
                  Probeer een andere zoekterm of bekijk alle categorieën.
                </p>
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
      </section>

      {filteredQuickLinks.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-extrabold tracking-tight">Snel naar</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {filteredQuickLinks.map(({ label, path, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className="flex min-h-14 items-center gap-3 rounded-2xl border bg-card p-4 text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                {label}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
