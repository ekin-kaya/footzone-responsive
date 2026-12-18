export const competitionCodes = ["FL1", "PL", "PD", "BL1", "SA"] as const;
export type CompetitionCode = (typeof competitionCodes)[number];

export interface Competition {
  id: number;
  code: CompetitionCode;
  name: string;
  area: { name: string };
  emblem: string | null;
  currentSeason: { startDate: string; endDate: string; currentMatchday: number | null } | null;
}

export interface Team {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string | null;
}

export interface StandingRow {
  position: number;
  team: Team;
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  goalDifference: number;
  points: number;
}

export interface Match {
  id: number;
  competition: Pick<Competition, "code" | "name">;
  utcDate: string;
  status: "FINISHED";
  matchday: number | null;
  homeTeam: Team;
  awayTeam: Team;
  score: { fullTime: { home: number | null; away: number | null } };
}

export interface LeagueOverview {
  competition: Competition;
  teamCount: number;
  leader: StandingRow | undefined;
}

export interface LeagueDetails {
  competition: Competition;
  standings: readonly StandingRow[];
  matches: readonly Match[];
}

export interface Club {
  team: Team;
  competition: Pick<Competition, "code" | "name">;
}

export interface MatchGroup {
  competition: Pick<Competition, "code" | "name" | "emblem">;
  matches: readonly Match[];
}
