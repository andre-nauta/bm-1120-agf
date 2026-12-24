import { ClipboardList, Construction } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const SECTION_COLOR = "hsl(220 70% 45%)";

const placeholderProcessen = [
  {
    title: "Orderverwerking",
    description: "Hoe verwerk je binnenkomende orders en controleer je leveringen?",
    steps: ["Stap 1: Order ontvangen en controleren", "Stap 2: Levering controleren op juistheid", "Stap 3: Afwijkingen registreren"],
  },
  {
    title: "Kwaliteitcontrole",
    description: "Richtlijnen voor het beoordelen van de kwaliteit van AGF-producten.",
    steps: ["Stap 1: Visuele inspectie", "Stap 2: Temperatur meten", "Stap 3: Resultaten vastleggen"],
  },
  {
    title: "Presentatie & schapping",
    description: "Zo presenteer je de afdeling aantrekkelijk en overzichtelijk voor klanten.",
    steps: ["Stap 1: Schappen vullen volgens planogram", "Stap 2: Producten roteren (FIFO)", "Stap 3: Prijzen en labels controleren"],
  },
  {
    title: "Derving registreren",
    description: "Hoe en wanneer registreer je derving in het systeem.",
    steps: ["Stap 1: Derving vast stellen", "Stap 2: Registreren in KPI-systeem", "Stap 3: Oorzaak code kiezen"],
  },
];

export default function Werkprocessen() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-6 animate-fade-in">
      {/* Pagina header */}
      <div className="flex items-start gap-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${SECTION_COLOR} / 0.1`, color: SECTION_COLOR }}
        >
          <ClipboardList className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold tracking-tight">Werkprocessen</h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Stappenplannen en werkinstructies voor de meest voorkomende taken op de AGF-afdeling.
            Klik op een proces om de stappen te bekijken.
          </p>
        </div>
      </div>

      {/* Proces lijst */}
      <div className="grid gap-3">
        {placeholderProcessen.map((proces, index) => (
          <Card key={proces.title} className="overflow-hidden">
            <Accordion type="single" collapsible>
              <AccordionItem value={`item-${index}`} className="border-b-0">
                <AccordionTrigger className="px-5 py-4 hover:no-underline hover:bg-muted/50">
                  <div className="flex items-center gap-3 text-left">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-xs font-bold"
                      style={{ backgroundColor: `${SECTION_COLOR} / 0.1`, color: SECTION_COLOR }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <div className="font-semibold text-sm">{proces.title}</div>
                      <div className="text-xs text-muted-foreground font-normal">{proces.description}</div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-4">
                  <ol className="space-y-2 ml-11">
                    {proces.steps.map((step) => (
                      <li key={step} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span
                          className="h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: SECTION_COLOR }}
                        />
                        {step}
                      </li>
                    ))}
                  </ol>
                  <div className="ml-11 mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground italic">
                    <Construction className="h-3 w-3" />
                    Deze inhoud wordt verder uitgewerkt.
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>
        ))}
      </div>
    </div>
  );
}
