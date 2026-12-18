import Link from "next/link";
import type { LeagueOverview } from "@/lib/football-types";
import { LeagueBadge } from "./football-badges";
import { Icon } from "./icon";

export function LeagueCard({ competition, teamCount, leader }: LeagueOverview) {
  return (
    <Link
      href={`/championnats/${competition.code}`}
      className="panel group flex h-full flex-col justify-between gap-3 p-4 motion-safe:transition-colors hover:border-primary hover:bg-raised"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-3 md:gap-4">
          <div className="grid size-10 shrink-0 place-items-center rounded-[10px] md:size-11 md:bg-raised">
            <LeagueBadge code={competition.code} emblem={competition.emblem} />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-card-title font-semibold wrap-anywhere">{competition.name}</h3>
            <p className="text-xs wrap-anywhere text-muted">
              {competition.area.name}
              {leader && <span className="md:hidden"> · Leader {leader.team.shortName}</span>}
              {teamCount > 0 && <span className="hidden md:inline"> · {teamCount} clubs</span>}
            </p>
          </div>
        </div>
        <span className="shrink-0 text-muted group-hover:text-primary"><Icon name="chevron_right" /></span>
      </div>
      {leader && (
        <div className="hidden items-center justify-between gap-2 border-t border-line pt-3 text-xs md:flex">
          <span className="min-w-0 wrap-anywhere text-muted">Leader · {leader.team.shortName}</span>
          <span className="shrink-0 font-mono font-semibold text-primary tabular-nums">{leader.points} pts</span>
        </div>
      )}
    </Link>
  );
}
