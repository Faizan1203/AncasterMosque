import { routes } from "@/config/routes";
import type { NavItem } from "@/lib/types";

export const navItems: readonly NavItem[] = [
  { href: routes.home, label: "Home" },
  { href: routes.prayerTimes, label: "Prayer Times" },
  { href: routes.donate, label: "Donate" },
  { href: routes.quranClasses, label: "Quran Classes" },
];
