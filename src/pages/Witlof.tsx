import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChefHat,
  Clock,
  History,
  Leaf,
  Lightbulb,
  PackageOpen,
  Scale,
  Snowflake,
  Sprout,
  Tag,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import witlofMooi from "@/assets/witlof-mooi.svg";
import witlofLichtgroen from "@/assets/witlof-lichtgroen.svg";

const SECTION_COLOR = "hsl(160 60% 42%)";

const avondStappen = [
  "Controleer de witlof op lichtgroene verkleuringen.",
  "Haal afwijkende stronkjes uit de presentatie.",
  "Dek de mooie witlof af met de kleppen.",
];

const dervingStappen = [
  {
    title: "Wegen",
    description: "Weeg de afgekeurde stronkjes bij elkaar.",
    icon: Scale,
  },
  {
    title: "Stickeren",
    description: "Breng de sticker aan op de afgekeurde witlof.",
    icon: Tag,
  },
  {
    title: "Naar de koelcel",
    description: "Leg de stronkjes in de dervingkist in de koelcel.",
    icon: Snowflake,
  },
];

const achtergrond = [
  {
    title: "Herkomst",
    description:
      "Witlof behoort tot de cichoreifamilie, net als andijvie en radicchio. De wilde voorloper, cichorei, groeit van nature in Europa en rond de Middellandse Zee.",
    icon: Sprout,
  },
  {
    title: "Geschiedenis",
    description:
      "De witlof zoals wij die kennen, is in de 19e eeuw in België ontwikkeld. Rond 1830 ontdekte men daar dat cichoreiwortels in het donker witte scheuten vormen. Die techniek werd de basis voor de moderne witlofteelt.",
    icon: History,
  },
  {
    title: "Wist je dat?",
    description:
      "Witlof groeit in twee fases: eerst vormt de plant een wortel in de volle grond. Daarna worden de wortels in het donker getrokken, zodat er compacte witte stronkjes ontstaan. Licht laat de bladeren groen kleuren en kan de smaak bitterder maken.",
    icon: Lightbulb,
  },
];

const bereidingsStappen = [
  {
    title: "Maak de stronkjes schoon",
    description:
      "Verwijder beschadigde buitenste bladeren en snijd een stuk van de onderkant. Spoel de witlof kort af onder koud water en dep hem droog.",
  },
  {
    title: "Verwijder de harde kern",
    description:
      "Halveer de stronkjes in de lengte en snijd de driehoekige harde kern eruit voor een mildere smaak. In de kern zitten veel bitterstoffen.",
  },
  {
    title: "Kies je bereidingswijze",
    description:
      "Eet witlof rauw in een salade, stoof de helften 10–15 minuten in boter met een scheutje water, roerbak reepjes kort of maak een gratin met ham en kaas.",
  },
];

const gerechten = [
  "Witlofsalade met appel, peer of noten",
  "Klassiek witlofgratin met ham en kaas",
  "Gestoofde witlof als warm bijgerecht",
  "Witlofreepjes in een roerbakgerecht of soep",
];

export default function Witlof() {
  return (
    <div className="container mx-auto max-w-6xl space-y-10 px-4 py-8 animate-fade-in">
      <Link
        to="/producten"
        className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Terug naar producten &amp; kwaliteit
      </Link>

      <header className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${SECTION_COLOR} / 0.12`, color: SECTION_COLOR }}
        >
          <Leaf className="h-7 w-7" />
        </div>
        <div className="space-y-2">
          <div
            className="text-[11px] font-bold uppercase tracking-wider"
            style={{ color: SECTION_COLOR }}
          >
            Groente · Productkaart
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Witlof</h1>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Zo beoordeel en presenteer je witlof, verwerk je derving en haal je het lekkerste uit
            deze frisse, licht bittere groente.
          </p>
        </div>
      </header>

      <nav aria-label="Onderdelen op deze pagina" className="flex flex-wrap gap-2">
        {[
          ["#avondroutine", "Avondroutine"],
          ["#kwaliteit", "Kwaliteit & derving"],
          ["#achtergrond", "Achtergrond"],
          ["#bereiding", "Bereiding"],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="rounded-full border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {label}
          </a>
        ))}
      </nav>

      <section id="avondroutine" className="scroll-mt-24">
        <Card
          className="overflow-hidden border-0 text-white shadow-md"
          style={{ background: "linear-gradient(135deg, hsl(158 48% 24%), hsl(160 55% 34%))" }}
        >
          <CardContent className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-50">
                <Clock className="h-3.5 w-3.5" />
                Avondroutine · na 18:00
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold tracking-tight">
                  Rustig in de winkel? Dek de witlof af.
                </h2>
                <p className="text-sm leading-relaxed text-emerald-50/90">
                  Als het na 18:00 rustiger wordt, dek je de witlof in de presentatie af met de
                  kleppen. Zo beperk je de invloed van licht en help je groenverkleuring te
                  voorkomen.
                </p>
              </div>
            </div>
            <ol className="space-y-3">
              {avondStappen.map((stap, index) => (
                <li key={stap} className="flex items-center gap-3 rounded-lg bg-white/10 p-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-xs font-extrabold text-emerald-800">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-emerald-50">{stap}</span>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </section>

      <section id="kwaliteit" className="scroll-mt-24 space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold tracking-tight">Kwaliteit: wat doe je met de witlof?</h2>
          <p className="text-sm text-muted-foreground">
            Beoordeel de stronkjes en volg direct de juiste vervolgstap.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="border-emerald-200 bg-emerald-50/70">
            <CardContent className="space-y-4 p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-emerald-800">
                  In de presentatie
                </span>
              </div>
              <img
                src={witlofMooi}
                alt="Mooie witlof: een stevige, gesloten stronk met witte tot lichtgele bladeren"
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl border border-emerald-200 bg-white object-cover shadow-sm"
              />
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-emerald-950">Mooie witlof</h3>
                <p className="text-sm text-emerald-800">Frisse, verzorgd uitziende stronkjes.</p>
              </div>
              <ul className="space-y-2 text-sm text-emerald-900">
                {["Stevig en gesloten", "Wit tot lichtgeel", "Zonder beschadigingen"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="rounded-lg border border-emerald-200 bg-white/70 p-3 text-xs font-medium leading-relaxed text-emerald-900">
                Deze witlof blijft in de presentatie en wordt na 18:00 afgedekt met de kleppen.
              </p>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50/70">
            <CardContent className="space-y-4 p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-800">
                  Uit de presentatie
                </span>
              </div>
              <img
                src={witlofLichtgroen}
                alt="Witlof met lichtgroene verkleuringen aan de buitenbladeren en bladpunten"
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl border border-amber-200 bg-white object-cover shadow-sm"
              />
              <div className="space-y-1">
                <h3 className="text-lg font-extrabold text-amber-950">Witlof met lichtgroene verkleuringen</h3>
                <p className="text-sm text-amber-800">Stronkjes met zichtbare lichtgroene verkleuringen.</p>
              </div>
              <ul className="space-y-2 text-sm text-amber-900">
                {[
                  "Haal de stronkjes uit de presentatie",
                  "Verzamel de afgekeurde witlof",
                  "Verwerk meerdere stronkjes via de dervingroutine",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="rounded-lg border border-amber-200 bg-white/70 p-3 text-xs font-medium leading-relaxed text-amber-900">
                Deze witlof willen we niet meer in de presentatie hebben.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="space-y-5 p-6">
            <div className="space-y-1">
              <h3 className="text-lg font-extrabold tracking-tight">Meerdere stronkjes afgekeurd?</h3>
              <p className="text-sm text-muted-foreground">Zo verwerk je de witlof voor derving.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {dervingStappen.map(({ title, description, icon: Icon }, index) => (
                <div key={title} className="relative rounded-lg border bg-background p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-lg"
                      style={{ backgroundColor: `${SECTION_COLOR} / 0.1`, color: SECTION_COLOR }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold">{title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-dashed">
          <CardContent className="flex items-start gap-4 p-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <PackageOpen className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-sm font-bold">Lege witlofdoosjes? Naar de kassa.</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                De lege witlofdoosjes zijn uitstekend geschikt om netjes bij de kassa neer te zetten.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="achtergrond" className="scroll-mt-24 space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold tracking-tight">Meer weten over witlof</h2>
          <p className="text-sm text-muted-foreground">
            Een bijzondere groente met een bijzondere manier van telen.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {achtergrond.map(({ title, description, icon: Icon }) => (
            <Card key={title}>
              <CardContent className="space-y-4 p-5">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${SECTION_COLOR} / 0.1`, color: SECTION_COLOR }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-extrabold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="bereiding" className="scroll-mt-24 space-y-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
            <ChefHat className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold tracking-tight">Witlof klaar maken</h2>
            <p className="text-sm text-muted-foreground">
              Fris, knapperig en licht bitter: witlof is rauw én warm veelzijdig.
            </p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <Card>
            <CardContent className="space-y-5 p-6">
              {bereidingsStappen.map((stap, index) => (
                <div key={stap.title} className="flex gap-4">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                    style={{ backgroundColor: `${SECTION_COLOR} / 0.12`, color: SECTION_COLOR }}
                  >
                    {index + 1}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold">{stap.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{stap.description}</p>
                  </div>
                </div>
              ))}
              <div className="rounded-lg bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
                <strong>Liever minder bitter?</strong> Verwijder de harde kern en combineer witlof
                met zoete ingrediënten, zoals appel of peer, of met een romige kaassaus.
              </div>
            </CardContent>
          </Card>

          <Card style={{ borderTopColor: SECTION_COLOR, borderTopWidth: 3 }}>
            <CardContent className="space-y-4 p-6">
              <h3 className="font-extrabold">Wat kun je ermee maken?</h3>
              <ul className="space-y-3">
                {gerechten.map((gerecht) => (
                  <li key={gerecht} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: SECTION_COLOR }} />
                    {gerecht}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
