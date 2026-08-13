"use client";

import Link from "next/link";
import { HeartOff, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/properties";
import { useFavorites } from "@/lib/favorites";

export default function FavorisPage() {
  const { ids } = useFavorites();
  const favoriteProperties = properties.filter((p) => ids.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <SectionHeading
        eyebrow="Votre sélection"
        title="Mes favoris"
        description="Enregistrés sur cet appareil — le cœur sur une fiche bien les ajoute ou les retire de cette liste."
      />

      <div className="mt-10">
        {favoriteProperties.length === 0 ? (
          <div className="border hairline bg-blanc px-6 py-16 text-center">
            <HeartOff className="mx-auto text-encre-soft" size={32} strokeWidth={1.5} />
            <p className="mt-4 font-display text-xl text-encre">
              Aucun bien enregistré pour l&apos;instant
            </p>
            <p className="mt-2 text-sm text-encre-soft">
              Parcourez nos annonces et cliquez sur le cœur d&apos;une fiche pour la
              retrouver ici.
            </p>
            <Link
              href="/biens"
              className="mt-6 inline-flex items-center gap-2 bg-cuivre px-5 py-2.5 text-sm font-medium text-blanc hover:bg-cuivre-light"
            >
              Voir les biens <ArrowUpRight size={15} />
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {favoriteProperties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
