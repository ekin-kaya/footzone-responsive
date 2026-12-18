import Link from "next/link";

export default function NotFound() {
  return (
    <section className="panel flex flex-col items-start gap-3 p-6">
      <h1 className="page-title">Page introuvable</h1>
      <p className="text-muted">Retrouve les compétitions disponibles depuis l’accueil.</p>
      <Link href="/" className="primary-link">Retour à l’accueil</Link>
    </section>
  );
}
