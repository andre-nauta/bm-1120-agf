import { Link } from "react-router-dom";
import {
  Apple,
  ArrowRight,
  CheckCircle2,
  Construction,
  Leaf,
  ShieldCheck,
  ThermometerSnowflake,
  Truck,
} from "lucide-react";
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
    title: "Bewaaradvies",
    description: "Optimale temperatuur en bewaaromstandigheden per productgroep.",
    icon: ThermometerSnowflake,
  },
];

export default function Producten() {
  return (
    <div className="container mx-auto space-y-8 px-4 py-8 animate-fade-in">
      <div className="flex items-start gap-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg"
          style={{ backgroundColor: `${SECTION_COLOR} / 0.1`, color: SECTION_COLOR }}
        >
          <Apple className="h-6 w-6" />
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold tracking-tight">Producten &amp; kwaliteit</h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            Praktische productkennis en duidelijke kwaliteitsafspraken voor onze AGF-afdeling.
            Van herkennen en presenteren tot derving en bereiden.
          </p>
        </div>
      </div>

      <Link to="/producten/witlof" className="group block">
        <Card
          className="overflow-hidden transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md"
          style={{
            borderColor: "hsl(160 60% 42% / 0.35)",
            background: "linear-gradient(135deg, hsl(160 60% 42% / 0.09), hsl(0 0% 100%) 65%)",
          }}
        >
          <CardContent className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_320px] lg:items-center">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${SECTION_COLOR} / 0.12`, color: SECTION_COLOR }}
                >
                  <Leaf className="h-6 w-6" />
                </div>
                <div>
                  <div
                    className="text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: SECTION_COLOR }}
                  >
                    Product in de kijker
                  </div>
                  <h2 className="text-2xl font-extrabold tracking-tight">Witlof</h2>
                </div>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Alles over mooie witlof, groenverkleuring, de avondroutine na 18:00 en de
                verwerking van derving. Ook vind je hier de geschiedenis en bereidingswijzen.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {["Kwaliteit herkennen", "Derving verwerken", "Lekker bereiden"].map((item) => (
                  <div key={item} className="flex items-center gap-1.5 text-xs font-medium">
                    <CheckCircle2 className="h-4 w-4" style={{ color: SECTION_COLOR }} />
                    {item}
                  </div>
                ))}
              </div>
              <div
                className="inline-flex items-center gap-2 text-sm font-bold"
                style={{ color: SECTION_COLOR }}
              >
                Bekijk de witlofinstructies
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-emerald-900">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Mooie witlof
                </div>
                <p className="mt-1 text-xs leading-relaxed text-emerald-800">
                  Fris, stevig en wit tot lichtgeel: in de presentatie houden.
                </p>
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
                  <Leaf className="h-4 w-4 text-amber-600" />
                  Witlof met lichtgroene verkleuringen
                </div>
                <p className="mt-1 text-xs leading-relaxed text-amber-800">
                  Uit de presentatie halen en volgens de dervingroutine verwerken.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold tracking-tight">Meer productinformatie</h2>
          <p className="text-sm text-muted-foreground">Deze onderdelen werken we verder uit.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categorieen.map(({ title, description, icon: Icon }) => (
            <Card key={title} style={{ borderTopColor: SECTION_COLOR, borderTopWidth: 3 }}>
              <CardContent className="flex h-full items-start gap-4 p-5">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${SECTION_COLOR} / 0.1`, color: SECTION_COLOR }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold">{title}</h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
                  <div className="flex items-center gap-1.5 pt-1 text-[11px] italic text-muted-foreground">
                    <Construction className="h-3 w-3" />
                    Wordt verder uitgewerkt
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
