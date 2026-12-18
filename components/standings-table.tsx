import type { StandingRow } from "@/lib/football-types";
import { TeamBadge } from "./football-badges";

const stats = [
  { field: "playedGames", label: "MJ", fullLabel: "Matchs joués", className: "w-9" },
  { field: "won", label: "G", fullLabel: "Gagnés", className: "hidden w-9 sm:table-cell" },
  { field: "draw", label: "N", fullLabel: "Nuls", className: "hidden w-9 sm:table-cell" },
  { field: "lost", label: "P", fullLabel: "Perdus", className: "hidden w-9 sm:table-cell" },
  { field: "points", label: "Pts", fullLabel: "Points", className: "w-11 font-bold text-primary" },
] satisfies { field: keyof StandingRow; label: string; fullLabel: string; className: string }[];

export function StandingsTable({ standings, league }: { standings: readonly StandingRow[]; league: string }) {
  if (standings.length === 0) {
    return <p className="panel p-4 text-sm text-muted">Aucun classement disponible.</p>;
  }

  return (
    <div className="panel">
      <table className="w-full table-fixed border-separate border-spacing-0 text-left">
        <caption className="sr-only">Classement général · {league}</caption>
        <thead className="bg-panel-low text-xs text-muted">
          <tr>
            <th scope="col" className="w-9 rounded-tl-2xl border-b border-line p-2 text-center"><span aria-hidden="true">#</span><span className="sr-only">Rang</span></th>
            <th scope="col" className="border-b border-line px-2 py-3">Club</th>
            {stats.map(({ field, label, fullLabel, className }) => (
              <th key={field} scope="col" className={`border-b border-line py-3 text-center last:rounded-tr-2xl ${className}`}>
                <span aria-hidden="true">{label}</span><span className="sr-only">{fullLabel}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm">
          {standings.map((row) => (
            <tr key={row.team.id} className="[&:not(:last-child)>*]:border-b [&>*]:border-line">
              <td className={`py-3 text-center font-mono text-xs font-semibold tabular-nums ${row.position === 1 ? "text-primary" : "text-muted"}`}>{row.position}</td>
              <th scope="row" className="px-2 py-3 font-semibold">
                <div className="flex items-center gap-2">
                  <TeamBadge team={row.team} />
                  <span className="min-w-0 wrap-anywhere">{row.team.shortName}</span>
                </div>
              </th>
              {stats.map(({ field, className }) => (
                <td key={field} className={`py-3 text-center font-mono text-xs tabular-nums ${className}`}>{row[field]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
