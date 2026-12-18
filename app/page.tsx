import Link from "next/link";
import { Suspense } from "react";
import { FootballLoading } from "@/components/football-loading";
import { Icon } from "@/components/icon";
import { LeagueCard } from "@/components/league-card";
import { MatchCard } from "@/components/match-card";
import { getLeagueOverviews, getRecentMatches } from "@/lib/football-data";

async function Championships() {
  const leagues = await getLeagueOverviews();
  if (leagues.length === 0) return <p className="panel p-4 text-sm text-muted">Aucun championnat disponible.</p>;

  return (
    <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
      {leagues.map((league) => <li key={league.competition.code} className="min-w-0"><LeagueCard {...league} /></li>)}
    </ul>
  );
}

async function RecentMatches() {
  const matches = await getRecentMatches();
  if (matches.length === 0) return <p className="panel p-4 text-sm text-muted">Aucun résultat disponible.</p>;

  return (
    <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4">
      {matches.map((match) => <li key={match.id} className="min-w-0"><MatchCard match={match} /></li>)}
    </ul>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <header className="panel flex flex-wrap items-center justify-between gap-4 p-4 sm:p-6">
        <div className="min-w-0 max-w-[36rem]">
          <p className="mb-1 text-xs font-semibold tracking-wide text-primary">Football européen</p>
          <h1 className="page-title">Bienvenue sur FootZone</h1>
          <p className="mt-2 text-sm text-pretty text-muted lg:text-base">
            Classements, clubs et résultats des cinq grands championnats européens.
          </p>
        </div>
        <Link href="/matchs" className="primary-link hidden lg:inline-flex">Voir les matchs</Link>
      </header>

      <section id="championnats" aria-labelledby="championnats-titre" className="flex flex-col gap-3 md:gap-4">
        <h2 id="championnats-titre" className="section-title">Championnats européens</h2>
        <Suspense fallback={<FootballLoading label="Chargement des championnats…" />}><Championships /></Suspense>
      </section>

      <section aria-labelledby="resultats-recents" className="flex flex-col gap-3 md:gap-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <h2 id="resultats-recents" className="section-title">Résultats récents</h2>
          <Link href="/matchs" className="text-link">Tous les matchs <Icon name="arrow_forward" /></Link>
        </div>
        <Suspense fallback={<FootballLoading label="Chargement des résultats…" />}><RecentMatches /></Suspense>
      </section>
    </div>
  );
}
