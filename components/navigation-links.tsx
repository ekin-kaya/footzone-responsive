"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./icon";

const navigation = [
  { label: "Accueil", href: "/", icon: "home" },
  { label: "Championnats", href: "/#championnats", icon: "emoji_events" },
  { label: "Clubs", href: "/clubs", icon: "shield" },
  { label: "Matchs", href: "/matchs", icon: "sports_soccer" },
] satisfies { label: string; href: string; icon: IconName }[];

export function NavigationLinks({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  const current = pathname.startsWith("/championnats/") ? "/#championnats" : pathname;

  const arrangement = mobile
    ? "min-h-16 flex-col justify-center gap-1 px-1 text-[0.6875rem] sm:text-xs focus-visible:-outline-offset-2"
    : "min-h-11 items-center gap-4 rounded-[10px] px-4 text-sm";

  return (
    <nav
      aria-label={mobile ? "Navigation mobile" : "Navigation principale"}
      className={mobile ? "grid grid-cols-4" : "flex flex-col gap-1"}
    >
      {navigation.map(({ href, label, icon }) => {
        const active = href === current;
        const tone = active
          ? (mobile ? "text-primary" : "bg-accent text-on-accent")
          : "text-muted hover:bg-panel hover:text-ink";

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? (href === "/#championnats" ? "location" : "page") : undefined}
            className={`flex min-w-0 items-center font-semibold motion-safe:transition-colors ${arrangement} ${tone}`}
          >
            <Icon name={icon} filled={active} />
            <span className="max-w-full text-center wrap-anywhere">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
