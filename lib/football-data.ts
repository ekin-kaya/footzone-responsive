import { fixtureLeagues } from "./football-fixtures";
import type { Club, CompetitionCode, LeagueDetails, LeagueOverview, Match, MatchGroup } from "./football-types";

function newestFirst(matches: readonly Match[]): Match[] {
  return [...matches].sort((a, b) => b.utcDate.localeCompare(a.utcDate));
}

// Point d’entrée des pages. La future source réseau conservera ces contrats.
export async function getLeagueOverviews(): Promise<LeagueOverview[]> {
  return fixtureLeagues.map(({ competition, teamCount, standings }) => ({
    competition, teamCount, leader: standings[0],
  }));
}

export async function getLeagueDetails(code: CompetitionCode): Promise<LeagueDetails | undefined> {
  const league = fixtureLeagues.find(({ competition }) => competition.code === code);
  if (!league) return undefined;

  return { ...league, matches: newestFirst(league.matches) };
}

export async function getClubs(): Promise<Club[]> {
  return fixtureLeagues
    .flatMap(({ competition, standings }) => standings.map(({ team, position }) => ({
      team, position, competition: { code: competition.code, name: competition.name },
    })))
    .sort((a, b) => a.position - b.position)
    .map(({ team, competition }) => ({ team, competition }));
}

export async function getRecentMatches(): Promise<Match[]> {
  return newestFirst(fixtureLeagues.flatMap(({ matches }) => matches)).slice(0, 5);
}

export async function getMatchGroups(): Promise<MatchGroup[]> {
  return fixtureLeagues.map(({ competition, matches }) => ({
    competition,
    matches: newestFirst(matches),
  }));
}
