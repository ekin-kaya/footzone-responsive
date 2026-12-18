import type { Match } from "@/lib/football-types";
import { MatchScoreline } from "./match-list";

export function MatchCard({ match }: { match: Match }) {
  const { competition, homeTeam, awayTeam, score, matchday } = match;
  const teams = [
    { team: homeTeam, goals: score.fullTime.home },
    { team: awayTeam, goals: score.fullTime.away },
  ];

  return (
    <article className="panel flex h-full flex-col gap-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs font-semibold">
        <p className="text-primary">{competition.name}{matchday !== null && ` · Journée ${matchday}`}</p>
        <p className="text-muted">Terminé</p>
      </div>
      <div className="flex flex-col gap-2 md:hidden">
        {teams.map(({ team, goals }) => (
          <div key={team.id} className="flex items-center justify-between gap-3 text-sm">
            <span className="min-w-0 font-semibold wrap-anywhere">{team.shortName}</span>
            <span className="font-mono font-bold tabular-nums">
              {goals ?? <><span aria-hidden="true">—</span><span className="sr-only">Score indisponible</span></>}
            </span>
          </div>
        ))}
      </div>
      <div className="hidden md:block"><MatchScoreline match={match} /></div>
    </article>
  );
}
