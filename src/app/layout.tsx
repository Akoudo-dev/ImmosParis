import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FavoritesProvider } from "@/lib/favorites";

export const metadata: Metadata = {
  title: {
    default: "ImmosParis — Agence immobilière parisienne",
    template: "%s · ImmosParis",
  },
  description:
    "ImmosParis accompagne acheteurs, vendeurs et locataires dans les 20 arrondissements de Paris : achat, vente, location et estimation offerte en 48h.",
  metadataBase: new URL("https://www.immosparis.fr"),
  openGraph: {
    title: "ImmosParis — Agence immobilière parisienne",
    description:
      "Achat, vente, location et estimation dans les 20 arrondissements de Paris.",
    siteName: "ImmosParis",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,500&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-pierre text-encre">
        <FavoritesProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </FavoritesProvider>
      </body>
    </html>
  );
}
