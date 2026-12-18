import type { Match, MatchGroup } from "@/lib/football-types";
import { LeagueBadge } from "./football-badges";
import { formatMatchDate, MatchList } from "./match-list";

export function MatchGroupCard({ competition, matches }: MatchGroup) {
  const groups = new Map<string, Match[]>();
  for (const match of matches) {
    const date = formatMatchDate(match.utcDate);
    const day = groups.get(date);
    if (day) day.push(match);
    else groups.set(date, [match]);
  }

  const anchor = competition.code.toLowerCase();
  const heading = `${anchor}-titre`;

  return (
    <section id={anchor} aria-labelledby={heading} className="panel self-start">
      <header className="flex items-center gap-2 rounded-t-2xl border-b border-line bg-panel-low px-4 py-3">
        <LeagueBadge code={competition.code} emblem={competition.emblem} size="small" />
        <h2 id={heading} className="font-display text-card-title font-semibold">{competition.name}</h2>
      </header>
      {groups.size ? Array.from(groups, ([date, day]) => (
        <div key={date} className="border-line [&:not(:last-child)]:border-b">
          <h3 className="px-4 pt-3 text-xs font-semibold text-primary"><time dateTime={day[0].utcDate}>{date}</time></h3>
          <MatchList matches={day} />
        </div>
      )) : <MatchList matches={matches} />}
    </section>
  );
}
