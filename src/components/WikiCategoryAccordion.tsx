import { CheckCircle2, Construction, type LucideIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export type WikiCategory = {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  topics: string[];
  items?: string[];
  numbered?: boolean;
  emptyMessage?: string;
};

type WikiCategoryAccordionProps = {
  categories: WikiCategory[];
};

export function WikiCategoryAccordion({ categories }: WikiCategoryAccordionProps) {
  return (
    <Accordion type="single" collapsible className="space-y-4">
      {categories.map(
        ({
          id,
          title,
          description,
          icon: Icon,
          color,
          bgColor,
          topics,
          items = [],
          numbered = false,
          emptyMessage = "Deze informatie wordt verder uitgewerkt.",
        }) => (
          <AccordionItem
            key={id}
            id={id}
            value={id}
            className="scroll-mt-24 overflow-hidden rounded-2xl border bg-card shadow-sm"
          >
            <AccordionTrigger className="gap-3 p-5 hover:bg-muted/40 hover:no-underline">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
                style={{ backgroundColor: bgColor, color }}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1 space-y-1">
                <span className="block font-display text-base font-extrabold sm:text-lg">
                  {title}
                </span>
                <span className="block text-sm font-normal leading-relaxed text-muted-foreground">
                  {description}
                </span>
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-5 pb-5">
              {topics.length > 0 && (
                <ul className="mb-4 flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              )}
              {items.length > 0 ? (
                numbered ? (
                  <ol className="space-y-3">
                    {items.map((item, index) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-xl bg-muted/60 p-3 text-sm leading-relaxed"
                      >
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                          style={{ backgroundColor: bgColor, color }}
                        >
                          {index + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="space-y-3">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-relaxed">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0"
                          style={{ color }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )
              ) : (
                <div className="flex items-start gap-3 rounded-xl bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
                  <Construction className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                  <p>{emptyMessage}</p>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        ),
      )}
    </Accordion>
  );
}
