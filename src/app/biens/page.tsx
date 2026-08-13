import { Suspense } from "react";
import type { Metadata } from "next";
import PropertyFilters from "@/components/PropertyFilters";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Acheter et louer à Paris",
  description:
    "Parcourez les biens à vendre et à louer d'ImmosParis dans les 20 arrondissements de Paris, filtrables par quartier, type et budget.",
};

export default function BiensPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <SectionHeading
        eyebrow="Nos biens"
        title="Acheter ou louer à Paris"
        description="Chaque annonce est vérifiée par l'agence de quartier ImmosParis en charge du secteur."
      />
      <div className="mt-10">
        <Suspense fallback={<div className="text-sm text-encre-soft">Chargement des biens…</div>}>
          <PropertyFilters />
        </Suspense>
      </div>
    </div>
  );
}
