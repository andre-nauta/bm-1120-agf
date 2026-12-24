import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center px-4 py-24 text-center space-y-4">
      <span className="text-6xl font-extrabold text-muted-foreground/30">404</span>
      <h1 className="text-xl font-bold">Pagina niet gevonden</h1>
      <p className="text-sm text-muted-foreground max-w-md">
        De pagina die je zoekt bestaat niet of is verplaatst.
      </p>
      <Button asChild>
        <Link to="/">
          <Home className="h-4 w-4" />
          Terug naar home
        </Link>
      </Button>
    </div>
  );
}
