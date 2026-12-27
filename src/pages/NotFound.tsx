import { Link } from "react-router-dom";
import { Home, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center space-y-5 px-4 py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/10 text-primary">
        <SearchX className="h-10 w-10" />
      </div>
      <div className="space-y-2">
        <span className="font-display text-sm font-extrabold uppercase tracking-wider text-primary">404</span>
        <h1 className="font-display text-3xl font-black">Pagina niet gevonden</h1>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          De pagina die je zoekt bestaat niet of is verplaatst. Ga terug naar de wiki om verder te zoeken.
        </p>
      </div>
      <Button asChild className="min-h-11 rounded-xl px-5">
        <Link to="/">
          <Home className="h-4 w-4" />
          Terug naar home
        </Link>
      </Button>
    </div>
  );
}
