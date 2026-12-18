import type { Metadata } from "next";
import localFont from "next/font/local";
import { Afacad_Flux, Radio_Canada_Big, Red_Hat_Mono } from "next/font/google";
import { DataSource } from "@/components/data-source";
import { BrandLink, DesktopSidebar, MobileNavigation } from "@/components/navigation";
import "./globals.css";

const display = Afacad_Flux({ subsets: ["latin"], variable: "--font-afacad" });
const body = Radio_Canada_Big({ subsets: ["latin"], variable: "--font-radio-canada" });
const mono = Red_Hat_Mono({ subsets: ["latin"], variable: "--font-red-hat", preload: false });
const symbols = localFont({
  src: "./fonts/material-symbols.woff2",
  variable: "--font-material-symbols",
  display: "block",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: { default: "FootZone – Football européen", template: "%s | FootZone" },
  description: "Les classements, les clubs et les résultats des cinq grands championnats européens.",
  icons: { icon: "/footzone.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable} ${mono.variable} ${symbols.variable}`}>
      <body className="min-h-svh antialiased">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-3 focus:font-semibold focus:text-on-accent"
        >
          Aller au contenu
        </a>
        <header className="sticky top-0 z-20 flex min-h-14 items-center border-b border-line bg-sidebar px-4 lg:hidden">
          <BrandLink />
        </header>
        <div className="lg:flex">
          <DesktopSidebar />
          <main
            id="contenu"
            tabIndex={-1}
            className="mx-auto min-w-0 max-w-7xl flex-1 px-4 pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))] md:px-6 lg:p-8"
          >
            {children}
            <footer className="mt-8 border-t border-line pt-4 text-xs text-muted lg:hidden">
              <DataSource />
            </footer>
          </main>
        </div>
        <MobileNavigation />
      </body>
    </html>
  );
}
