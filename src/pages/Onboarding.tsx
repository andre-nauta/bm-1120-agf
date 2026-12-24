import { GraduationCap, Construction, CalendarDays, Users, Monitor, HelpCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const SECTION_COLOR = "hsl(35 90% 55%)";

const onboardingSteps = [
  {
    title: "Eerste week",
    description: "Je eerste dagen: rondleiding, kennismaking met het team, werkplekinrichting en eerste taken.",
    icon: CalendarDays,
    items: ["Dag 1: Welkom & rondleiding", "Dag 2-3: Meelopen met ervaren collega", "Dag 4-5: Eerste zelfstandige taken"],
  },
  {
    title: "Team & contacten",
    description: "Wie is wie op de afdeling en wie je waarvoor kunt benaderen.",
    icon: Users,
    items: ["Afdelingsmanager AGF", "Vaste collega's op de werkvloer", "HR-contactpersoon"],
  },
  {
    title: "Systemen & tools",
    description: "Overzicht van de systemen die je nodig hebt en hoe je toegang krijgt.",
    icon: Monitor,
    items: ["Kassa & pinsysteem", "KPI-dashboard (agf-kpi)", "Bestelsysteem leveringen", "Rooster-app"],
  },
  {
    title: "Veelgestelde vragen",
    description: "Antwoorden op de vragen die nieuwe medewerkers het vaakst stellen.",
    icon: HelpCircle,
    items: ["Hoe vraag ik vrij?", "Waar vind ik werkkleding?", "Bij wie meld ik mij ziek?"],
  },
];

export default function Onboarding() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-6 animate-fade-in">
      {/* Pagina header */}
      <div className="flex items-start gap-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${SECTION_COLOR} / 0.1`, color: SECTION_COLOR }}
        >
          <GraduationCap className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold tracking-tight">Onboarding</h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Welkom aan boord! Hier vind je alles wat je als nieuwe medewerker moet weten om
            goed te starten op de AGF-afdeling.
          </p>
        </div>
      </div>

      {/* Onboarding stappen */}
      <div className="grid gap-4 sm:grid-cols-2">
        {onboardingSteps.map(({ title, description, icon: Icon, items }, index) => (
          <Card
            key={title}
            className="transition-all duration-200 hover:shadow-md"
            style={{ borderTopColor: SECTION_COLOR, borderTopWidth: 3 }}
          >
            <CardContent className="p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${SECTION_COLOR} / 0.1`, color: SECTION_COLOR }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: SECTION_COLOR }}>
                    Stap {index + 1}
                  </div>
                  <h2 className="font-bold text-sm">{title}</h2>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
              <ul className="space-y-1.5">
                {items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span
                      className="h-1 w-1 rounded-full shrink-0"
                      style={{ backgroundColor: SECTION_COLOR }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground italic">
        <Construction className="h-3 w-3" />
        Deze sectie wordt verder uitgewerkt met gedetailleerde informatie en documenten.
      </div>
    </div>
  );
}
