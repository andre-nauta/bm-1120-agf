import { Link, useLocation } from "react-router-dom";
import { Home, ClipboardList, Apple, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";
import boonsLogo from "@/assets/boons-markt-logo.svg";

const navItems = [
  { label: "Home", path: "/", icon: Home },
  { label: "Werkprocessen", path: "/werkprocessen", icon: ClipboardList },
  { label: "Producten", path: "/producten", icon: Apple },
  { label: "Onboarding", path: "/onboarding", icon: GraduationCap },
];

export function Header() {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container mx-auto flex items-center justify-between px-4 py-2">
        {/* Logo / merk */}
        <Link to="/" className="flex items-center gap-3 group">
          <img src={boonsLogo} alt="Boon's Markt" className="h-8 w-auto" />
          <div className="hidden sm:flex flex-col border-l pl-3">
            <span className="text-xs font-bold leading-tight tracking-tight">
              Medewerkersportaal
            </span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground leading-tight">
              AGF · Barendrecht
            </span>
          </div>
        </Link>

        {/* Navigatie */}
        <nav className="flex items-center gap-1">
          {navItems.map(({ label, path, icon: Icon }) => {
            const active = pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
