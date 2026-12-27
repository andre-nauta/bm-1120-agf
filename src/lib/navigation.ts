import { Apple, ClipboardList, GraduationCap, Home, type LucideIcon } from "lucide-react";

export type NavigationItem = {
  label: string;
  desktopLabel: string;
  path: string;
  icon: LucideIcon;
};

export const navigationItems: NavigationItem[] = [
  { label: "Home", desktopLabel: "Home", path: "/", icon: Home },
  {
    label: "Processen",
    desktopLabel: "Werkprocessen",
    path: "/werkprocessen",
    icon: ClipboardList,
  },
  { label: "Producten", desktopLabel: "Producten", path: "/producten", icon: Apple },
  {
    label: "Onboarding",
    desktopLabel: "Onboarding",
    path: "/onboarding",
    icon: GraduationCap,
  },
];

export function isNavigationItemActive(pathname: string, path: string) {
  if (path === "/") {
    return pathname === "/";
  }

  return pathname === path || pathname.startsWith(`${path}/`);
}
