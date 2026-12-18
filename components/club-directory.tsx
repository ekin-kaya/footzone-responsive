"use client";

import { useState } from "react";
import type { Club, CompetitionCode } from "@/lib/football-types";
import { TeamBadge } from "./football-badges";
import { Icon } from "./icon";

interface ClubDirectoryProps {
  clubs: readonly Club[];
  competitions: readonly Club["competition"][];
}

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("fr-FR").trim();
}

export function ClubDirectory({ clubs, competitions }: ClubDirectoryProps) {
  const [search, setSearch] = useState("");
  const [league, setLeague] = useState<CompetitionCode | "all">("all");
  const query = normalize(search);
  const filtered = clubs.filter(({ team, competition }) => {
    const matchesLeague = league === "all" || competition.code === league;
    const matchesQuery = [team.name, team.shortName, team.tla].some((value) => normalize(value).includes(query));
    return matchesLeague && matchesQuery;
  });
  const filters = [{ code: "all" as const, name: "Tous" }, ...competitions];

  return (
    <section aria-label="Annuaire des clubs" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3 md:gap-4">
        <form role="search" onSubmit={(event) => event.preventDefault()} className="relative w-full min-w-0 max-w-sm lg:min-w-52 lg:flex-1">
          <label htmlFor="recherche-club" className="sr-only">Rechercher un club</label>
          <input
            id="recherche-club"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.currentTarget.value)}
            onKeyDown={(event) => { if (event.key === "Escape") setSearch(""); }}
            placeholder="Rechercher un club…"
            className="min-h-11 w-full rounded-[10px] border border-line bg-panel py-2 pr-4 pl-11 text-base placeholder:text-muted focus:border-primary md:text-sm"
          />
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-muted"><Icon name="search" /></span>
        </form>

        <div role="group" aria-label="Filtrer par championnat" className="flex min-w-0 flex-wrap gap-2">
          {filters.map(({ code, name }) => (
            <button
              key={code}
              type="button"
              aria-pressed={league === code}
              onClick={() => setLeague(code)}
              className="min-h-11 cursor-pointer rounded-full border border-line bg-panel px-3 py-2 text-sm font-semibold text-muted motion-safe:transition-colors hover:bg-raised hover:text-ink aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent sm:px-4"
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="text-xs text-muted">
        {filtered.length === 0 ? "Aucun club trouvé." : `${filtered.length} ${filtered.length === 1 ? "club" : "clubs"}`}
      </p>
      {filtered.length > 0 ? (
        <ul aria-label="Liste des clubs" className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {filtered.map(({ team, competition }) => (
            <li key={team.id} className="panel flex items-center gap-3 p-4 lg:flex-col lg:gap-4 lg:text-center">
              <div className="grid size-12 shrink-0 place-items-center rounded-full lg:size-16 lg:bg-raised"><TeamBadge team={team} size="large" /></div>
              <div className="min-w-0">
                <h2 className="font-display text-card-title font-semibold wrap-anywhere">{team.name}</h2>
                <p className="text-xs font-semibold text-primary">{competition.name}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : <p className="panel p-4 text-sm text-muted">Essaie un autre nom ou choisis un autre championnat.</p>}
    </section>
  );
}
