"use client";

export default function FootballError({ retry }: { retry: () => void }) {
  return (
    <section className="panel flex flex-col items-start gap-3 p-4 sm:p-6">
      <div role="alert">
        <h1 className="page-title">Impossible de charger les données</h1>
        <p className="mt-2 text-sm text-muted">Réessaie dans un instant pour actualiser les données de Football-Data.org.</p>
      </div>
      <button type="button" className="primary-link cursor-pointer" onClick={retry}>Réessayer</button>
    </section>
  );
}
