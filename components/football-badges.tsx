import Image from "next/image";
import type { CompetitionCode, Team } from "@/lib/football-types";

const leagueBadges = {
  FL1: { label: "L1", colors: "border-[#cefb03] bg-[#091c3e] text-white" },
  PL: { label: "PL", colors: "border-[#00ff85] bg-[#38003c] text-white" },
  PD: { label: "LL", colors: "border-[#ff746d] bg-[#a72526] text-white" },
  BL1: { label: "BL", colors: "border-[#ff6971] bg-[#a31220] text-white" },
  SA: { label: "SA", colors: "border-[#00e676] bg-[#0055a4] text-white" },
} satisfies Record<CompetitionCode, { label: string; colors: string }>;

const sizes = {
  small: "size-6 text-[0.625rem]",
  medium: "size-8 text-xs",
  large: "size-14 text-lg sm:size-16",
};

export function LeagueBadge({ code, size = "medium" }: { code: CompetitionCode; size?: keyof typeof sizes }) {
  const { label, colors } = leagueBadges[code];

  return (
    <span aria-hidden="true" className={`inline-grid shrink-0 place-items-center rounded-full border-2 font-mono font-bold ${colors} ${sizes[size]}`}>
      {label}
    </span>
  );
}

const teamColors = [
  "border-[#85a6e5] bg-[#16366b]",
  "border-[#f68a86] bg-[#751931]",
  "border-[#a0c9e8] bg-[#13435c]",
  "border-[#f2bf57] bg-[#58361b]",
  "border-[#8bd5a4] bg-[#204838]",
  "border-[#b49bdc] bg-[#48336b]",
];

export function TeamBadge({ team, size = "small" }: { team: Team; size?: "small" | "large" }) {
  const sizeClass = size === "large" ? "size-11 text-xs" : "size-6 text-[0.5625rem]";
  if (team.crest) {
    const dimensions = size === "large" ? 44 : 24;
    return <Image src={team.crest} alt="" width={dimensions} height={dimensions} className={`${sizeClass} shrink-0 object-contain`} unoptimized />;
  }

  return (
    <span aria-hidden="true" className={`inline-grid shrink-0 place-items-center rounded-full border font-mono font-bold text-white ${sizeClass} ${teamColors[team.id % teamColors.length]}`}>
      {team.tla}
    </span>
  );
}
