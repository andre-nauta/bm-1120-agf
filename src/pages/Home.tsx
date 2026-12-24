import { Link } from "react-router-dom";
import {
  ClipboardList,
  Apple,
  GraduationCap,
  ArrowRight,
  Sprout,
  Clock,
  Users,
  BookOpen,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const sections = [
  {
    title: "Werkprocessen",
    description:
      "Stappenplannen, procedures en werkinstructies voor alle veelvoorkomende taken op de afdeling AGF.",
    path: "/werkprocessen",
    icon: ClipboardList,
    color: "hsl(220 70% 45%)",
    bgColor: "hsl(220 70% 45% / 0.08)",
    topics: ["Orderverwerking", "Kwaliteitcontrole", "Presentatie & schapping", "Derving registreren"],
  },
  {
    title: "Producten & kwaliteit",
    description:
      "Praktische productkennis, kwaliteitsafspraken en werkinstructies voor onze AGF-producten.",
    path: "/producten",
    icon: Apple,
    color: "hsl(160 60% 42%)",
    bgColor: "hsl(160 60% 42% / 0.08)",
    topics: ["Witlof", "Kwaliteit & derving", "Avondroutine", "Bereidingsadvies"],
  },
  {
    title: "Onboarding",
    description:
      "Welkom! Alles wat je als nieuwe medewerker moet weten: eerste dagen, team, systemen en veelgestelde vragen.",
    path: "/onboarding",
    icon: GraduationCap,
    color: "hsl(35 90% 55%)",
    bgColor: "hsl(35 90% 55% / 0.08)",
    topics: ["Eerste week", "Team & contacten", "Systemen & tools", "FAQ"],
  },
];

const quickLinks = [
  { label: "Wie is wie?", icon: Users, path: "/onboarding" },
  { label: "Openingstijden", icon: Clock, path: "/werkprocessen" },
  { label: "Handboeken", icon: BookOpen, path: "/werkprocessen" },
];

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 space-y-10 animate-fade-in">
      {/* Hero */}
      <section className="text-center space-y-4 py-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
          <Sprout className="h-3.5 w-3.5" />
          AGF Afdeling · Barendrecht
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Welkom bij het Medewerkersportaal
        </h1>
        <p className="mx-auto max-w-2xl text-muted-foreground text-sm sm:text-base">
          Jouw centrale plek voor alle informatie over werkprocessen, producten en onboarding
          binnen de AGF-afdeling van Boon's Markt Barendrecht.
        </p>
      </section>

      {/* Sectie-tegels */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map(({ title, description, path, icon: Icon, color, bgColor, topics }) => (
          <Link key={path} to={path} className="group">
            <Card
              className="h-full transition-all duration-200 group-hover:shadow-md group-hover:-translate-y-0.5"
              style={{ borderTopColor: color, borderTopWidth: 3 }}
            >
              <CardContent className="p-5 space-y-4">
                <div
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg"
                  style={{ backgroundColor: bgColor, color: color }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-lg font-bold tracking-tight">{title}</h2>
                  <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
                </div>
                <ul className="space-y-1">
                  {topics.map((topic) => (
                    <li key={topic} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <span
                        className="h-1 w-1 rounded-full shrink-0"
                        style={{ backgroundColor: color }}
                      />
                      {topic}
                    </li>
                  ))}
                </ul>
                <div
                  className="inline-flex items-center gap-1 text-xs font-semibold pt-1 transition-transform group-hover:translate-x-1"
                  style={{ color }}
                >
                  Bekijk sectie <ArrowRight className="h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>

      {/* Snelkoppelingen */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
          Snel naar
        </h2>
        <div className="flex flex-wrap gap-2">
          {quickLinks.map(({ label, icon: Icon, path }) => (
            <Link
              key={label}
              to={path}
              className="inline-flex items-center gap-1.5 rounded-full border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
