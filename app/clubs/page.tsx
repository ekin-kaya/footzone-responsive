import type { Metadata } from "next";
import { ClubDirectory } from "@/components/club-directory";
import { getClubs, getLeagueOverviews } from "@/lib/football-data";

export const metadata: Metadata = { title: "Clubs européens" };

export default async function ClubsPage() {
  const [clubs, leagues] = await Promise.all([getClubs(), getLeagueOverviews()]);
  const competitions = leagues.map(({ competition: { code, name } }) => ({ code, name }));

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      <header className="flex flex-col gap-1">
        <h1 className="page-title">Clubs européens</h1>
        <p className="text-sm text-muted">Explore les équipes des cinq grands championnats européens.</p>
      </header>
      <ClubDirectory clubs={clubs} competitions={competitions} />
    </div>
  );
}
