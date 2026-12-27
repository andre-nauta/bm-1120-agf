import { Link, useLocation } from "react-router-dom";
import { isNavigationItemActive, navigationItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import boonsLogo from "@/assets/boons-markt-logo.svg";

export function Header() {
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/85">
      <div className="container mx-auto flex min-h-16 items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <Link to="/" className="flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <img src={boonsLogo} alt="Boon's Markt" className="h-9 w-auto" />
          <div className="flex flex-col border-l pl-3">
            <span className="font-display text-sm font-extrabold leading-tight">
              Medewerkerswiki
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              AGF · Barendrecht
            </span>
          </div>
        </Link>

        <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-1 md:flex">
          {navigationItems.map(({ desktopLabel, path, icon: Icon }) => {
            const active = isNavigationItemActive(pathname, path);

            return (
              <Link
                key={path}
                to={path}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {desktopLabel}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
