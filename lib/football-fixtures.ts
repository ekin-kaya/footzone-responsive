import type { Competition, LeagueDetails, Match, StandingRow, Team } from "./football-types";

interface ClubFixture extends Omit<Team, "crest"> {
  won: number;
  draw: number;
  goalDifference: number;
}

interface MatchFixture {
  home: string;
  away: string;
  goals: readonly [number, number];
  utcDate: string;
}

type LeagueFixture = LeagueDetails & { teamCount: number };

function makeLeague(
  competition: Competition,
  teamCount: number,
  clubs: ClubFixture[],
  results: MatchFixture[],
): LeagueFixture {
  const teams = new Map<string, Team>();
  const playedGames = competition.currentSeason.currentMatchday;

  const table = clubs.map(({ id, name, shortName, tla, won, draw, goalDifference }) => {
    const team = { id, name, shortName, tla, crest: null };
    teams.set(tla, team);

    return {
      team, playedGames, won, draw, goalDifference,
      lost: playedGames - won - draw,
      points: won * 3 + draw,
    };
  });

  const standings: StandingRow[] = table
    .sort((a, b) => b.points - a.points || b.goalDifference - a.goalDifference)
    .map((row, index) => ({ ...row, position: index + 1 }));

  const matches: Match[] = results.map(({ home, away, goals, utcDate }, index) => {
    const homeTeam = teams.get(home);
    const awayTeam = teams.get(away);
    if (!homeTeam || !awayTeam) throw new Error(`Club simulé inconnu dans ${competition.code}`);

    return {
      id: competition.id * 100 + index,
      competition: { code: competition.code, name: competition.name },
      utcDate,
      status: "FINISHED",
      matchday: competition.currentSeason.currentMatchday,
      homeTeam,
      awayTeam,
      score: { fullTime: { home: goals[0], away: goals[1] } },
    };
  });

  return { competition, teamCount, standings, matches };
}

const season = { startDate: "2026-08-21", endDate: "2027-05-23", currentMatchday: 15 };

// Les résultats et les classements sont fictifs. Chaque ligue présente un extrait de ses clubs.
export const fixtureLeagues = [
  makeLeague(
    { id: 2015, code: "FL1", name: "Ligue 1", area: { name: "France" }, currentSeason: season },
    18,
    [
      { id: 524, name: "Paris Saint-Germain", shortName: "Paris SG", tla: "PSG", won: 12, draw: 1, goalDifference: 24 },
      { id: 516, name: "Olympique de Marseille", shortName: "Marseille", tla: "OM", won: 10, draw: 3, goalDifference: 16 },
      { id: 548, name: "AS Monaco", shortName: "Monaco", tla: "ASM", won: 9, draw: 4, goalDifference: 11 },
      { id: 523, name: "Olympique Lyonnais", shortName: "Lyon", tla: "OL", won: 8, draw: 3, goalDifference: 9 },
      { id: 522, name: "OGC Nice", shortName: "Nice", tla: "OGC", won: 7, draw: 4, goalDifference: 5 },
      { id: 521, name: "LOSC Lille", shortName: "Lille", tla: "LOS", won: 7, draw: 3, goalDifference: 3 },
    ],
    [
      { home: "PSG", away: "OL", goals: [3, 1], utcDate: "2026-12-13T20:00:00Z" },
      { home: "OM", away: "OGC", goals: [2, 2], utcDate: "2026-12-13T16:00:00Z" },
      { home: "LOS", away: "ASM", goals: [0, 1], utcDate: "2026-12-12T18:00:00Z" },
    ],
  ),
  makeLeague(
    { id: 2021, code: "PL", name: "Premier League", area: { name: "Angleterre" }, currentSeason: season },
    20,
    [
      { id: 64, name: "Liverpool FC", shortName: "Liverpool", tla: "LIV", won: 11, draw: 3, goalDifference: 23 },
      { id: 57, name: "Arsenal FC", shortName: "Arsenal", tla: "ARS", won: 11, draw: 2, goalDifference: 19 },
      { id: 65, name: "Manchester City FC", shortName: "Man. City", tla: "MCI", won: 10, draw: 3, goalDifference: 17 },
      { id: 61, name: "Chelsea FC", shortName: "Chelsea", tla: "CHE", won: 9, draw: 3, goalDifference: 12 },
      { id: 67, name: "Newcastle United FC", shortName: "Newcastle", tla: "NEW", won: 8, draw: 4, goalDifference: 8 },
      { id: 58, name: "Aston Villa FC", shortName: "Aston Villa", tla: "AVL", won: 8, draw: 2, goalDifference: 6 },
    ],
    [
      { home: "LIV", away: "MCI", goals: [2, 0], utcDate: "2026-12-13T18:00:00Z" },
      { home: "ARS", away: "CHE", goals: [1, 1], utcDate: "2026-12-13T14:00:00Z" },
      { home: "NEW", away: "AVL", goals: [3, 2], utcDate: "2026-12-12T16:00:00Z" },
    ],
  ),
  makeLeague(
    { id: 2014, code: "PD", name: "La Liga", area: { name: "Espagne" }, currentSeason: season },
    20,
    [
      { id: 81, name: "FC Barcelone", shortName: "Barcelone", tla: "BAR", won: 12, draw: 2, goalDifference: 25 },
      { id: 86, name: "Real Madrid CF", shortName: "Real Madrid", tla: "RMA", won: 11, draw: 3, goalDifference: 20 },
      { id: 78, name: "Atlético de Madrid", shortName: "Atlético", tla: "ATM", won: 10, draw: 3, goalDifference: 15 },
      { id: 77, name: "Athletic Club", shortName: "Athletic", tla: "ATH", won: 8, draw: 4, goalDifference: 9 },
      { id: 94, name: "Villarreal CF", shortName: "Villarreal", tla: "VIL", won: 8, draw: 3, goalDifference: 6 },
      { id: 90, name: "Real Betis Balompié", shortName: "Real Betis", tla: "BET", won: 7, draw: 4, goalDifference: 3 },
    ],
    [
      { home: "BAR", away: "BET", goals: [3, 0], utcDate: "2026-12-13T19:00:00Z" },
      { home: "ATM", away: "ATH", goals: [2, 1], utcDate: "2026-12-13T15:00:00Z" },
      { home: "RMA", away: "VIL", goals: [2, 0], utcDate: "2026-12-12T20:00:00Z" },
    ],
  ),
  makeLeague(
    { id: 2002, code: "BL1", name: "Bundesliga", area: { name: "Allemagne" }, currentSeason: season },
    18,
    [
      { id: 5, name: "FC Bayern Munich", shortName: "Bayern Munich", tla: "FCB", won: 12, draw: 2, goalDifference: 27 },
      { id: 3, name: "Bayer 04 Leverkusen", shortName: "Leverkusen", tla: "B04", won: 10, draw: 4, goalDifference: 18 },
      { id: 4, name: "Borussia Dortmund", shortName: "Dortmund", tla: "BVB", won: 10, draw: 2, goalDifference: 15 },
      { id: 721, name: "RB Leipzig", shortName: "Leipzig", tla: "RBL", won: 9, draw: 3, goalDifference: 10 },
      { id: 19, name: "Eintracht Francfort", shortName: "Francfort", tla: "SGE", won: 8, draw: 3, goalDifference: 6 },
      { id: 10, name: "VfB Stuttgart", shortName: "Stuttgart", tla: "VFB", won: 7, draw: 4, goalDifference: 5 },
    ],
    [
      { home: "FCB", away: "RBL", goals: [4, 1], utcDate: "2026-12-13T17:00:00Z" },
      { home: "B04", away: "VFB", goals: [2, 2], utcDate: "2026-12-13T13:00:00Z" },
      { home: "BVB", away: "SGE", goals: [2, 0], utcDate: "2026-12-12T15:00:00Z" },
    ],
  ),
  makeLeague(
    { id: 2019, code: "SA", name: "Serie A", area: { name: "Italie" }, currentSeason: season },
    20,
    [
      { id: 108, name: "FC Internazionale Milano", shortName: "Inter Milan", tla: "INT", won: 11, draw: 3, goalDifference: 20 },
      { id: 113, name: "SSC Naples", shortName: "Naples", tla: "NAP", won: 11, draw: 2, goalDifference: 16 },
      { id: 109, name: "Juventus FC", shortName: "Juventus", tla: "JUV", won: 9, draw: 5, goalDifference: 13 },
      { id: 98, name: "AC Milan", shortName: "AC Milan", tla: "MIL", won: 9, draw: 3, goalDifference: 9 },
      { id: 100, name: "AS Roma", shortName: "Roma", tla: "ROM", won: 8, draw: 3, goalDifference: 7 },
      { id: 102, name: "Atalanta BC", shortName: "Atalanta", tla: "ATA", won: 7, draw: 4, goalDifference: 4 },
    ],
    [
      { home: "INT", away: "MIL", goals: [2, 1], utcDate: "2026-12-13T19:45:00Z" },
      { home: "NAP", away: "ROM", goals: [1, 0], utcDate: "2026-12-13T14:30:00Z" },
      { home: "JUV", away: "ATA", goals: [1, 1], utcDate: "2026-12-12T19:30:00Z" },
    ],
  ),
];
