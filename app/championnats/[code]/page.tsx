import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeagueBadge } from "@/components/football-badges";
import { Icon } from "@/components/icon";
import { MatchList } from "@/components/match-list";
import { StandingsTable } from "@/components/standings-table";
import { getLeagueDetails } from "@/lib/football-data";
import { competitionCodes } from "@/lib/football-types";

export const metadata: Metadata = { title: "Championnat" };

export function generateStaticParams() {
  return competitionCodes.map((code) => ({ code }));
}

export default async function ChampionshipPage({ params }: PageProps<"/championnats/[code]">) {
  const { code } = await params;
  const leagueCode = competitionCodes.find((value) => value === code.toUpperCase());
  if (!leagueCode) notFound();

  const league = await getLeagueDetails(leagueCode);
  if (!league) notFound();

  const { competition, standings, matches } = league;
  const { currentSeason } = competition;
  const season = currentSeason && `${currentSeason.startDate.slice(0, 4)}–${currentSeason.endDate.slice(0, 4)}`;

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <header className="panel flex flex-wrap items-center justify-between gap-4 p-4 sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <LeagueBadge code={competition.code} emblem={competition.emblem} size="large" />
          <div className="min-w-0">
            <p className="mb-1 text-xs font-semibold text-primary">{competition.area.name}{season && ` · Saison ${season}`}</p>
            <h1 className="page-title">{competition.name}</h1>
          </div>
        </div>
        <Link href="/#championnats" className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-line bg-raised px-3 py-2 text-sm font-semibold hover:border-primary">
          <span className="text-primary"><Icon name="arrow_back" /></span>
          Tous les championnats
        </Link>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        <section aria-labelledby="classement-titre" className="flex min-w-0 flex-col gap-3 lg:col-span-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h2 id="classement-titre" className="section-title">Classement général</h2>
            {currentSeason?.currentMatchday != null && <p className="text-xs text-muted">Journée {currentSeason.currentMatchday}</p>}
          </div>
          <StandingsTable standings={standings} league={competition.name} />
        </section>

        <section aria-labelledby="ligue-resultats-titre" className="flex min-w-0 flex-col gap-3 lg:col-span-4">
          <h2 id="ligue-resultats-titre" className="section-title">Résultats récents</h2>
          <div className="panel"><MatchList matches={matches} showDate /></div>
          <Link href={`/matchs#${competition.code.toLowerCase()}`} className="text-link w-fit">
            Tous les résultats <Icon name="arrow_forward" />
          </Link>
        </section>
      </div>
    </div>
  );
}
