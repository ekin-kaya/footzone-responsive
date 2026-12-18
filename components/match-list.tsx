import type { Match } from "@/lib/football-types";
import { TeamBadge } from "./football-badges";

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "Europe/Paris",
});

export function formatMatchDate(utcDate: string): string {
  return dateFormatter.format(new Date(utcDate));
}

interface MatchListProps {
  matches: readonly Match[];
  showLeague?: boolean;
  showDate?: boolean;
}

export function MatchList({ matches, showLeague = false, showDate = false }: MatchListProps) {
  if (matches.length === 0) {
    return <p className="p-4 text-sm text-muted">Aucun résultat disponible.</p>;
  }

  return (
    <ul className="divide-y divide-line">
      {matches.map(({ id, competition, homeTeam, awayTeam, score, utcDate }) => {
        const { home, away } = score.fullTime;
        const complete = home !== null && away !== null;

        return (
          <li key={id} className="px-3 py-3 sm:px-4">
            {(showLeague || showDate) && (
              <p className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-xs text-muted">
                {showLeague && <span className="font-semibold text-primary">{competition.name}</span>}
                {showDate && <time dateTime={utcDate} className="first:mx-auto">{formatMatchDate(utcDate)}</time>}
              </p>
            )}
            <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 text-sm">
              <div className="flex min-w-0 items-center justify-end gap-2">
                <span className={`text-right wrap-anywhere ${complete && home > away ? "font-semibold" : "text-muted"}`}>{homeTeam.shortName}</span>
                <div className="hidden min-[360px]:block"><TeamBadge team={homeTeam} /></div>
              </div>
              <span className="rounded-md bg-raised px-2 py-1 text-center font-mono text-sm font-bold tabular-nums">
                {complete ? `${home} – ${away}` : <><span aria-hidden="true">—</span><span className="sr-only">Score indisponible</span></>}
              </span>
              <div className="flex min-w-0 items-center gap-2">
                <div className="hidden min-[360px]:block"><TeamBadge team={awayTeam} /></div>
                <span className={`wrap-anywhere ${complete && away > home ? "font-semibold" : "text-muted"}`}>{awayTeam.shortName}</span>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
