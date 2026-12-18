import Image from "next/image";
import Link from "next/link";
import { NavigationLinks } from "./navigation-links";

export function BrandLink() {
  return (
    <Link href="/" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-[10px]">
      <Image src="/footzone.svg" width={36} height={36} alt="" unoptimized />
      <span className="font-display text-headline font-bold tracking-tight">FootZone</span>
    </Link>
  );
}

export function DesktopSidebar() {
  return (
    <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col justify-between gap-6 overflow-y-auto border-r border-line bg-sidebar p-6 lg:flex">
      <div className="flex flex-col gap-8">
        <BrandLink />
        <NavigationLinks />
      </div>
      <footer className="flex flex-col gap-1 border-t border-line pt-4 text-xs">
        <p className="font-semibold text-primary">Saison 2026–2027</p>
        <p className="text-muted">Données simulées</p>
      </footer>
    </aside>
  );
}

export function MobileNavigation() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-sidebar pb-[env(safe-area-inset-bottom)] lg:hidden">
      <NavigationLinks mobile />
    </div>
  );
}
