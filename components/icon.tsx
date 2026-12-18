export type IconName = "arrow_back" | "arrow_forward" | "chevron_right" | "emoji_events" | "home" | "search" | "shield" | "sports_soccer";

export function Icon({ name, filled = false }: { name: IconName; filled?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-[1em] shrink-0 items-center justify-center overflow-hidden font-symbols text-[1.25rem] leading-none font-normal whitespace-nowrap [font-feature-settings:'liga'] ${filled ? "[font-variation-settings:'FILL'_1]" : ""}`}
    >
      {name}
    </span>
  );
}
