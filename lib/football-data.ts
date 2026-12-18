import "server-only";

import { cacheLife } from "next/cache";
import { connection } from "next/server";
import { logoUrl, requestList, toTeam } from "./football-api";
import { competitionCodes } from "./football-types";
import type { Club, Competition, CompetitionCode, LeagueDetails, LeagueOverview, Match, MatchGroup, StandingRow, Team } from "./football-types";

const countries: Record<string, string> = {
  England: "Angleterre",
  Spain: "Espagne",
  Germany: "Allemagne",
  Italy: "Italie",
};

async function readCompetitions(): Promise<Competition[]> {
  "use cache: remote";
  cacheLife({ stale: 300, revalidate: 3_600, expire: 86_400 });

  const catalogue = await requestList("/competitions", "competitions");
  return competitionCodes.flatMap((code) => {
    const league = catalogue.find((competition) => competition.code === code);
    if (!league) return [];

    return [{
      id: league.id,
      code,
      name: code === "PD" ? "La Liga" : league.name,
      area: { name: countries[league.area.name] ?? league.area.name },
      emblem: logoUrl(league.emblem),
      currentSeason: league.currentSeason && {
        startDate: league.currentSeason.startDate,
        endDate: league.currentSeason.endDate,
        currentMatchday: league.currentSeason.currentMatchday,
      },
    }];
  });
}

async function readStandings(code: CompetitionCode): Promise<StandingRow[]> {
  "use cache: remote";
  cacheLife({ stale: 300, revalidate: 900, expire: 21_600 });

  const standings = await requestList(`/competitions/${code}/standings`, "standings");
  const total = standings.find(({ type }) => type === "TOTAL");

  return (total?.table ?? []).flatMap(({ team, position, playedGames, won, draw, lost, goalDifference, points }) => {
    const club = toTeam(team);
    return club ? [{ team: club, position, playedGames, won, draw, lost, goalDifference, points }] : [];
  });
}

async function readTeams(code: CompetitionCode): Promise<Team[]> {
  "use cache: remote";
  cacheLife({ stale: 300, revalidate: 86_400, expire: 259_200 });

  const teams = await requestList(`/competitions/${code}/teams`, "teams");
  return teams.flatMap((team) => {
    const club = toTeam(team);
    return club ? [club] : [];
  });
}

async function readMatches(code: CompetitionCode): Promise<Omit<Match, "competition">[]> {
  "use cache: remote";
  cacheLife({ stale: 300, revalidate: 600, expire: 7_200 });

  const matches = await requestList(`/competitions/${code}/matches?status=FINISHED`, "matches");
  return matches.flatMap<Omit<Match, "competition">>(({ id, utcDate, status, matchday, homeTeam, awayTeam, score }) => {
    if (status !== "FINISHED") return [];
    const home = toTeam(homeTeam);
    const away = toTeam(awayTeam);
    if (!home || !away) return [];

    return [{ id, utcDate, status, matchday, homeTeam: home, awayTeam: away, score: { fullTime: score.fullTime } }];
  }).sort((a, b) => b.utcDate.localeCompare(a.utcDate)).slice(0, 12);
}

function competitionRef({ code, name, emblem }: Competition) {
  return { code, name, emblem };
}

// Commencer à la requête pour éviter d'utiliser la clé et le quota pendant le build.
export async function getLeagueOverviews(): Promise<LeagueOverview[]> {
  await connection();
  const competitions = await readCompetitions();
  return Promise.all(competitions.map(async (competition) => {
    const standings = await readStandings(competition.code);
    return { competition, teamCount: standings.length, leader: standings[0] };
  }));
}

export async function getLeagueDetails(code: CompetitionCode): Promise<LeagueDetails | undefined> {
  await connection();
  const competitions = await readCompetitions();
  const competition = competitions.find((league) => league.code === code);
  if (!competition) return undefined;

  const [standings, matches] = await Promise.all([readStandings(code), readMatches(code)]);
  return { competition, standings, matches: matches.slice(0, 5).map((match) => ({ ...match, competition: competitionRef(competition) })) };
}

export async function getClubDirectory(): Promise<{ clubs: Club[]; competitions: Club["competition"][] }> {
  await connection();
  const catalogue = await readCompetitions();
  const competitions = catalogue.map(({ code, name }) => ({ code, name }));
  const lists = await Promise.all(competitions.map(async (competition) => {
    const teams = await directoryTeams(competition.code);
    return teams.map((team) => ({ team, competition }));
  }));

  return { competitions, clubs: lists.flat().sort((a, b) => a.team.name.localeCompare(b.team.name, "fr")) };
}

async function directoryTeams(code: CompetitionCode): Promise<Team[]> {
  try {
    return await readTeams(code);
  } catch (error) {
    // Le classement TOTAL fournit les mêmes champs que l'annuaire utilise.
    const standings = await readStandings(code);
    if (standings.length === 0) throw error;
    return standings.map(({ team }) => team);
  }
}

export async function getRecentMatches(): Promise<Match[]> {
  const groups = await getMatchGroups();
  return groups.flatMap(({ matches }) => matches).sort((a, b) => b.utcDate.localeCompare(a.utcDate)).slice(0, 5);
}

export async function getMatchGroups(): Promise<MatchGroup[]> {
  await connection();
  const competitions = await readCompetitions();
  return Promise.all(competitions.map(async (league) => {
    const competition = competitionRef(league);
    const matches = (await readMatches(competition.code)).map((match) => ({ ...match, competition }));
    return { competition, matches };
  }));
}
