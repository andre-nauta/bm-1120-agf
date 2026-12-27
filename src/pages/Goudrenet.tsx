import {
  Apple,
  BookOpen,
  Cake,
  CalendarDays,
  CheckCircle2,
  ChefHat,
  CookingPot,
  Info,
  MessageCircle,
  Palette,
  Ruler,
  Salad,
  Snowflake,
  Sparkles,
  Tag,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { WikiSectionHeader } from "@/components/WikiSectionHeader";
import { Card, CardContent } from "@/components/ui/card";
import goudrenetImage from "@/assets/goudrenet.svg";

const ORANGE = "hsl(28 85% 45%)";
const ORANGE_BG = "hsl(38 92% 50% / 0.16)";
const GREEN = "hsl(158 64% 32%)";
const GREEN_BG = "hsl(158 64% 32% / 0.12)";

const pageSections = [
  { href: "#herkennen", label: "Herkennen", icon: Apple },
  { href: "#gebruiken", label: "Gebruiken", icon: ChefHat },
  { href: "#waarom-nu", label: "Waarom nu?", icon: Snowflake },
  { href: "#verkooptips", label: "Verkooptips", icon: Tag },
];

const characteristics = [
  {
    title: "Schil",
    description:
      "Groengeel tot goudgeel, vaak met een rode blos en natuurlijke roestvlekjes. De schil mag wat ruw zijn.",
    icon: Palette,
  },
  {
    title: "Vorm en vruchtvlees",
    description:
      "Meestal groot en iets onregelmatig van vorm. Het vruchtvlees is geelwit, stevig en sappig.",
    icon: Ruler,
  },
  {
    title: "Smaak",
    description:
      "Friszuur met voldoende zoet en een krachtig reinettenaroma. Proef zelf om de balans te ervaren.",
    icon: Sparkles,
  },
];

const uses = [
  {
    title: "Uit de hand",
    description: "Fris en sappig, met een duidelijke zure toets. Lekker voor wie dat waardeert.",
    icon: Apple,
  },
  {
    title: "Appeltaart",
    description: "Het stevige vruchtvlees en de krachtige smaak geven de vulling karakter.",
    icon: Cake,
  },
  {
    title: "Appelmoes",
    description: "Kook stukken zachtjes met een bodempje water. Voeg suiker naar smaak toe.",
    icon: CookingPot,
  },
  {
    title: "Salades & warm",
    description: "Snijd in partjes voor een frisse tegenhanger van kaas, noten of hartige gerechten.",
    icon: Salad,
  },
];

const preparation = [
  "Was de appel en verwijder het klokhuis. Schil de appel als het recept daarom vraagt.",
  "Snijd in gelijke stukken. Besprenkel gesneden appel met een beetje citroensap tegen bruinverkleuring.",
  "Gebruik rauw in salades, verwerk in gebak of kook zachtjes voor moes. Proef eerst en voeg suiker naar smaak toe.",
];

const reasons = [
  {
    title: "Echte winterappel",
    description:
      "De oogst is in oktober. Door de goede bewaarbaarheid is Goudrenet juist in de winter ruim beschikbaar.",
    icon: Snowflake,
  },
  {
    title: "Past bij winterse recepten",
    description:
      "De friszure, aromatische smaak komt goed tot zijn recht in appeltaart, appelmoes en warme gerechten.",
    icon: ChefHat,
  },
  {
    title: "Voor veel klanten geschikt",
    description:
      "Zowel een handappel voor wie van friszuur houdt als een keukenappel voor bakken en koken.",
    icon: Apple,
  },
  {
    title: "Een actie om te ontdekken",
    description:
      "De aanbieding geeft klanten een reden om dit klassieke en bijzondere appelras te proberen.",
    icon: Tag,
  },
];

const qualityTips = [
  "Kies gave, stevige en onbeschadigde appels.",
  "Natuurlijke roest en een ruwe schil horen bij het ras.",
  "Behandel appels voorzichtig: stoten veroorzaakt beurse plekken.",
  "Bewaar koel en donker volgens de afdelingsafspraak.",
];

const sources = [
  {
    label: "Verse Oogst – Rode Goudreinette: smaak, bewaren en gebruik",
    url: "https://www.verseoogst.nl/producten/rode-goudreinette",
  },
  {
    label: "Fruitpluktuin – Goudreinette: kenmerken en seizoen",
    url: "https://fruitpluktuin.nl/Appel/goudreinette",
  },
  {
    label: "Boomkwekerij Boon – Goudrenette: oogst en bewaarbaarheid",
    url: "https://tuinplanten-boon.be/bomen/fruitbomen/appelbomen/goudrenette-malus-d-renette-140",
  },
];

export default function Goudrenet() {
  return (
    <div className="container mx-auto max-w-5xl animate-fade-in space-y-10 px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader
        backTo="/producten"
        backLabel="Alle producten"
        eyebrow="Aanbieding · 28 dec t/m 3 jan"
        title="Goudrenet"
        description="Een stevige, friszure winterappel met veel aroma. Dit moet je erover weten en zo help je klanten een goede keuze te maken."
        icon={Apple}
        color={ORANGE}
        bgColor={ORANGE_BG}
      />

      <Card className="overflow-hidden rounded-3xl border-amber-200 bg-gradient-to-br from-amber-50 to-orange-100 shadow-sm">
        <CardContent className="grid p-0 md:grid-cols-2">
          <img
            src={goudrenetImage}
            alt="Drie goudrenetappels met een geelgouden schil, rode blos en bruine vlekjes"
            width={640}
            height={420}
            className="h-64 w-full object-cover sm:h-80 md:h-full"
          />
          <div className="flex flex-col justify-center space-y-4 p-6 sm:p-8">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-200/70 px-3 py-1 text-xs font-bold text-amber-900">
              <Snowflake className="h-4 w-4" />
              Winterappel
            </span>
            <div className="space-y-2">
              <h2 className="font-display text-2xl font-black text-amber-950 sm:text-3xl">
                Stevig, friszuur en vol aroma.
              </h2>
              <p className="text-sm leading-relaxed text-amber-900 sm:text-base">
                Goudrenet is een grote appel met een karakteristieke, licht ruwe schil. Lekker voor
                wie van friszuur houdt en zeer geschikt voor de keuken.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Handappel", "Appeltaart", "Appelmoes"].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/75 px-3 py-1.5 text-xs font-bold text-amber-900"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <nav aria-label="Onderdelen op deze pagina" className="flex gap-2 overflow-x-auto pb-2">
        {pageSections.map(({ href, label, icon: Icon }) => (
          <a
            key={href}
            href={href}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-bold text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground"
          >
            <Icon className="h-4 w-4" />
            {label}
          </a>
        ))}
      </nav>

      <section id="herkennen" className="scroll-mt-24 space-y-5">
        <WikiSectionHeader
          title="Zo herken je Goudrenet"
          description="Kijk verder dan alleen een perfect gladde, rode appel."
          icon={Apple}
          color={ORANGE}
          bgColor={ORANGE_BG}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {characteristics.map(({ title, description, icon: Icon }) => (
            <Card key={title} className="rounded-2xl">
              <CardContent className="space-y-3 p-5">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: ORANGE_BG, color: ORANGE }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-extrabold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex items-start gap-3 rounded-2xl bg-blue-50 p-4 text-sm leading-relaxed text-blue-900">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
          <p>
            <strong>Ruw is niet hetzelfde als beschadigd.</strong> Controleer appels toch op
            stootschade, schimmel en zachte plekken.
          </p>
        </div>
      </section>

      <section id="gebruiken" className="scroll-mt-24 space-y-5">
        <WikiSectionHeader
          title="Wat kun je ermee maken?"
          description="Van een fris tussendoortje tot een winterse appeltaart."
          icon={ChefHat}
          color={GREEN}
          bgColor={GREEN_BG}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {uses.map(({ title, description, icon: Icon }) => (
            <Card key={title} className="rounded-2xl">
              <CardContent className="space-y-3 p-5">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-2xl"
                  style={{ backgroundColor: GREEN_BG, color: GREEN }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-extrabold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="rounded-2xl">
          <CardContent className="space-y-4 p-5 sm:p-6">
            <h3 className="font-display text-lg font-extrabold">Zo maak je de appel klaar</h3>
            <ol className="space-y-3">
              {preparation.map((step, index) => (
                <li key={step} className="flex items-start gap-3 text-sm leading-relaxed">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-extrabold text-primary">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </section>

      <section id="waarom-nu" className="scroll-mt-24 space-y-5">
        <WikiSectionHeader
          title="Waarom deze aanbieding nu past"
          description="Goudrenet is een echte winterappel met een brede gebruiksmogelijkheid."
          icon={Snowflake}
          color={GREEN}
          bgColor={GREEN_BG}
        />
        <Card className="overflow-hidden rounded-3xl border-0 bg-gradient-to-br from-emerald-800 to-emerald-600 text-white shadow-lg">
          <CardContent className="space-y-5 p-5 sm:p-8">
            <div className="grid gap-3 sm:grid-cols-2">
              {reasons.map(({ title, description, icon: Icon }) => (
                <div key={title} className="rounded-2xl bg-white/10 p-4">
                  <Icon className="mb-3 h-6 w-6 text-emerald-100" />
                  <h3 className="font-display text-base font-extrabold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-emerald-50/90">{description}</p>
                </div>
              ))}
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-white p-4 text-sm leading-relaxed text-emerald-950">
              <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <p>
                <strong>Aanbiedingsperiode:</strong> maandag 28 december 2026 t/m zondag 3 januari
                2027. Prijs en actiemechaniek volg je via de winkelcommunicatie.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="verkooptips" className="scroll-mt-24 space-y-5">
        <WikiSectionHeader
          title="Zo verkoop je Goudrenet"
          description="Let op kwaliteit en geef klanten een korte, duidelijke reden om te kiezen."
          icon={Tag}
          color={ORANGE}
          bgColor={ORANGE_BG}
        />
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="rounded-2xl border-emerald-200 bg-emerald-50/70">
            <CardContent className="space-y-4 p-5 sm:p-6">
              <h3 className="font-display text-lg font-extrabold text-emerald-950">Kwaliteit & presentatie</h3>
              <ul className="space-y-3">
                {qualityTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-3 text-sm leading-relaxed text-emerald-900">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border-amber-200 bg-amber-50/70">
            <CardContent className="space-y-4 p-5 sm:p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                <MessageCircle className="h-5 w-5" />
              </div>
              <h3 className="font-display text-lg font-extrabold text-amber-950">Zo zeg je het tegen een klant</h3>
              <blockquote className="rounded-2xl bg-white/75 p-4 text-sm font-medium leading-relaxed text-amber-900">
                “Goudrenet is een stevige winterappel met een frisse, lichtzure smaak en veel aroma.
                Lekker uit de hand, maar ook ideaal voor appeltaart en appelmoes.”
              </blockquote>
            </CardContent>
          </Card>
        </div>
        <div className="flex items-start gap-3 rounded-2xl bg-primary/10 p-4 text-sm leading-relaxed text-emerald-900">
          <Tag className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p>
            <strong>Presentatietip:</strong> zet een kaartje met “Ideaal voor appeltaart” bij de
            appels en noem de friszure smaak. Zo weten klanten direct waar Goudrenet voor staat.
          </p>
        </div>
      </section>

      <section className="space-y-3 rounded-2xl border bg-card p-5">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="font-display text-lg font-extrabold">Bronnen voor productinformatie</h2>
        </div>
        <ul className="space-y-2">
          {sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold leading-relaxed text-primary underline underline-offset-4"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
