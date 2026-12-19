import { Dumbbell, LayoutGrid, ListChecks, CalendarRange, UserRound } from "lucide-react";

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Today", icon: LayoutGrid },
  { href: "/plans", label: "Plans", icon: CalendarRange },
  { href: "/routines", label: "Routines", icon: ListChecks },
  { href: "/exercises", label: "Exercises", icon: Dumbbell },
  { href: "/profile", label: "Profile", icon: UserRound },
] as const;
