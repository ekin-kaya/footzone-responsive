import type { Metadata } from "next";
import { MatchGroupCard } from "@/components/match-group-card";
import { getMatchGroups } from "@/lib/football-data";

export const metadata: Metadata = { title: "Résultats des matchs" };

export default async function MatchesPage() {
  const groups = await getMatchGroups();

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <header className="flex flex-col gap-1">
        <h1 className="page-title">Résultats des matchs</h1>
        <p className="text-sm text-muted">Jusqu’à 12 résultats récents par championnat, regroupés par date.</p>
      </header>

      {groups.length > 0 ? (
        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:gap-6">
          {groups.map((group) => <MatchGroupCard key={group.competition.code} {...group} />)}
        </div>
      ) : <p className="panel p-4 text-sm text-muted">Aucun résultat disponible.</p>}
    </div>
  );
}
