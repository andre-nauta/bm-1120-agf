import { Link, useLocation } from "react-router-dom";
import { isNavigationItemActive, navigationItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Mobiele navigatie"
      className="fixed inset-x-0 bottom-0 z-50 border-t bg-card/95 backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-4">
        {navigationItems.map(({ label, path, icon: Icon }) => {
          const active = isNavigationItemActive(pathname, path);

          return (
            <Link
              key={path}
              to={path}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex min-h-[68px] flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-bold transition-colors",
                active ? "text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active && <span className="absolute top-0 h-1 w-8 rounded-full bg-primary" />}
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
