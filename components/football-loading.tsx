export function FootballLoading({ label = "Chargement des données de football…" }: { label?: string }) {
  return (
    <div role="status" className="panel flex flex-col gap-3 p-4 text-sm text-muted sm:p-6">
      <p>{label}</p>
      <div aria-hidden="true" className="h-3 w-2/3 rounded-full bg-raised motion-safe:animate-pulse" />
      <div aria-hidden="true" className="h-3 w-1/2 rounded-full bg-raised motion-safe:animate-pulse" />
    </div>
  );
}
