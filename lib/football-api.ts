import "server-only";

import type { Competition, Match, StandingRow, Team } from "./football-types";

type ApiTeam = Omit<Team, "id" | "name" | "shortName" | "tla"> & {
  id: number | null;
  name: string | null;
  shortName: string | null;
  tla: string | null;
};

type ApiMatch = Omit<Match, "competition" | "status" | "homeTeam" | "awayTeam"> & {
  status: string;
  homeTeam: ApiTeam;
  awayTeam: ApiTeam;
};

interface ApiLists {
  competitions: Omit<Competition, "code"> & { code: string };
  standings: { type: string; table: (Omit<StandingRow, "team"> & { team: ApiTeam })[] };
  teams: ApiTeam;
  matches: ApiMatch;
}

const apiBase = "https://api.football-data.org/v4";
const minute = 60_000;
const maxCallsPerMinute = 10;
const starts: number[] = [];
let pauseUntil = 0;

async function reserveRequest(waitForSlot: boolean) {
  const deadline = Date.now() + minute + 2_000;

  for (;;) {
    const now = Date.now();
    while (starts.length > 0 && starts[0] + minute + 1_000 <= now) starts.shift();
    const nextSlot = Math.max(pauseUntil, starts.length >= maxCallsPerMinute ? starts[0] + minute + 1_000 : now);

    if (nextSlot <= now) {
      starts.push(now);
      return;
    }

    if (!waitForSlot || nextSlot > deadline) throw new Error("Quota Football-Data.org temporairement atteint.");
    await new Promise<void>((resolve) => setTimeout(resolve, nextSlot - now));
  }
}

function noteQuota(response: Response) {
  if (response.status !== 429 && response.headers.get("X-Requests-Available-Minute") !== "0") return;

  const value = response.headers.get("Retry-After") ?? response.headers.get("X-RequestCounter-Reset");
  const seconds = value !== null && /^\d+$/.test(value) ? Number(value) : 60;
  pauseUntil = Math.max(pauseUntil, Date.now() + (seconds + 1) * 1_000);
}

export async function requestList<K extends keyof ApiLists>(path: string, field: K): Promise<ApiLists[K][]> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (field !== "competitions") {
    const key = process.env.FOOTBALL_API_KEY?.trim();
    if (!key) throw new Error("FOOTBALL_API_KEY doit être configurée côté serveur.");

    await reserveRequest(field !== "teams");
    headers["X-Auth-Token"] = key;
  }

  const response = await fetch(apiBase + path, {
    headers,
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(12_000),
  });
  if (field !== "competitions") noteQuota(response);
  if (!response.ok) throw new Error(`Football-Data.org a répondu HTTP ${response.status} pour ${field}.`);

  const data: unknown = await response.json();
  const list = data && typeof data === "object" ? (data as Record<string, unknown>)[field] : undefined;
  if (!Array.isArray(list)) throw new Error(`Réponse Football-Data.org inattendue pour ${field}.`);

  return list as ApiLists[K][];
}

export function logoUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.origin === "https://crests.football-data.org" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export function toTeam(team: ApiTeam): Team | null {
  if (team.id === null || !team.name) return null;

  return {
    id: team.id,
    name: team.name,
    shortName: team.shortName || team.name,
    tla: team.tla || team.name.slice(0, 3).toUpperCase(),
    crest: logoUrl(team.crest),
  };
}
