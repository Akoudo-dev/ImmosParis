"use client";

import Image from "next/image";
import Link from "next/link";
import { BedDouble, Ruler, DoorOpen, Heart } from "lucide-react";
import type { Property } from "@/types";
import { formatPrice } from "@/lib/properties";
import { getArrondissement } from "@/lib/arrondissements";
import { useFavorites } from "@/lib/favorites";

export default function PropertyCard({ property }: { property: Property }) {
  const arr = getArrondissement(property.arrondissement);
  const { isFavorite, toggle } = useFavorites();
  const favorite = isFavorite(property.id);

  return (
    <Link
      href={`/biens/${property.id}`}
      className="group block overflow-hidden border hairline bg-blanc transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(28,27,23,0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-pierre-deep">
        <Image
          src={property.images[0]}
          alt={property.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* door-plaque style arrondissement number, echoing Paris street numbering plaques */}
        <div className="plaque absolute left-0 top-4 flex items-center gap-2 bg-ardoise px-3 py-1.5 text-blanc">
          <span className="text-sm font-medium">{arr.postal}</span>
        </div>

        <div className="absolute right-3 top-4 flex flex-col items-end gap-1.5">
          {property.new && (
            <span className="plaque bg-cuivre px-2.5 py-1 text-[0.7rem] uppercase tracking-wider text-blanc">
              Nouveauté
            </span>
          )}
          {property.underOffer && (
            <span className="plaque bg-encre px-2.5 py-1 text-[0.7rem] uppercase tracking-wider text-blanc">
              Sous offre
            </span>
          )}
        </div>

        <button
          type="button"
          aria-label={favorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          aria-pressed={favorite}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggle(property.id);
          }}
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-blanc/90 text-encre shadow transition-colors hover:bg-blanc"
        >
          <Heart
            size={17}
            strokeWidth={1.75}
            className={favorite ? "fill-cuivre text-cuivre" : "text-encre"}
          />
        </button>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg leading-snug text-encre">
            {property.title}
          </h3>
        </div>
        <p className="mt-1 text-sm text-encre-soft">
          {property.neighborhood} · {property.arrondissement}
          {property.arrondissement === 1 ? "er" : "e"} arr.
        </p>

        <div className="mt-4 flex items-center gap-4 text-sm text-encre-soft">
          <span className="flex items-center gap-1.5">
            <Ruler size={15} strokeWidth={1.75} /> {property.surface} m²
          </span>
          <span className="flex items-center gap-1.5">
            <DoorOpen size={15} strokeWidth={1.75} /> {property.rooms} pièces
          </span>
          <span className="flex items-center gap-1.5">
            <BedDouble size={15} strokeWidth={1.75} /> {property.bedrooms}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t hairline pt-4">
          <span className="font-display text-xl text-encre">
            {formatPrice(property.price, property.transaction)}
          </span>
          <span className="plaque text-xs text-encre-soft/70">{property.reference}</span>
        </div>
      </div>
    </Link>
  );
}
