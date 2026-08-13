import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BedDouble,
  Ruler,
  DoorOpen,
  ArrowUpLeft,
  Building2,
  Leaf,
  Phone,
} from "lucide-react";
import PropertyGallery from "@/components/PropertyGallery";
import ContactForm from "@/components/ContactForm";
import PropertyCard from "@/components/PropertyCard";
import { properties, getProperty, formatPrice } from "@/lib/properties";
import { getArrondissement } from "@/lib/arrondissements";
import { agencies } from "@/lib/agencies";

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const property = getProperty(id);
  if (!property) return {};
  return {
    title: property.title,
    description: property.description.slice(0, 155),
  };
}

const dpeColors: Record<string, string> = {
  A: "bg-emerald-600",
  B: "bg-emerald-500",
  C: "bg-lime-500",
  D: "bg-yellow-500",
  E: "bg-amber-600",
  F: "bg-orange-600",
  G: "bg-red-700",
};

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = getProperty(id);
  if (!property) notFound();

  const arr = getArrondissement(property.arrondissement);
  const agency = agencies.find((a) => a.id === property.agencyId);
  const similar = properties
    .filter(
      (p) =>
        p.id !== property.id &&
        (p.arrondissement === property.arrondissement || p.type === property.type)
    )
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <Link
        href="/biens"
        className="inline-flex items-center gap-1.5 text-sm text-encre-soft hover:text-cuivre"
      >
        <ArrowUpLeft size={15} /> Retour aux biens
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="plaque flex items-center gap-2 text-xs text-encre-soft">
            <span className="bg-ardoise px-2 py-1 text-blanc">{arr.postal}</span>
            <span>{property.reference}</span>
          </div>
          <h1 className="text-balance mt-4 font-display text-3xl leading-tight text-encre sm:text-4xl">
            {property.title}
          </h1>
          <p className="mt-2 text-base text-encre-soft">
            {property.neighborhood}, {property.arrondissement}
            {property.arrondissement === 1 ? "er" : "e"} arrondissement — {arr.name}
          </p>

          <div className="mt-8">
            <PropertyGallery images={property.images} title={property.title} />
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-y hairline py-6">
            <div className="flex items-center gap-2.5">
              <Ruler size={18} strokeWidth={1.5} className="text-cuivre" />
              <span className="text-sm text-encre">{property.surface} m² Carrez</span>
            </div>
            <div className="flex items-center gap-2.5">
              <DoorOpen size={18} strokeWidth={1.5} className="text-cuivre" />
              <span className="text-sm text-encre">{property.rooms} pièces</span>
            </div>
            <div className="flex items-center gap-2.5">
              <BedDouble size={18} strokeWidth={1.5} className="text-cuivre" />
              <span className="text-sm text-encre">
                {property.bedrooms} chambre{property.bedrooms > 1 ? "s" : ""}
              </span>
            </div>
            {property.floor && (
              <div className="flex items-center gap-2.5">
                <Building2 size={18} strokeWidth={1.5} className="text-cuivre" />
                <span className="text-sm text-encre">{property.floor}</span>
              </div>
            )}
            <div className="flex items-center gap-2.5">
              <Leaf size={18} strokeWidth={1.5} className="text-cuivre" />
              <span className="flex items-center gap-1.5 text-sm text-encre">
                DPE
                <span
                  className={`plaque flex h-5 w-5 items-center justify-center rounded-sm text-xs font-semibold text-white ${dpeColors[property.dpe]}`}
                >
                  {property.dpe}
                </span>
              </span>
            </div>
          </div>

          <div className="mt-10">
            <h2 className="font-display text-xl text-encre">Description</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-encre-soft">
              {property.description}
            </p>
          </div>

          {property.highlights.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-xl text-encre">Atouts du bien</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {property.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2.5 border hairline bg-blanc px-4 py-3 text-sm text-encre"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 bg-cuivre" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {similar.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-xl text-encre">Biens similaires</h2>
              <div className="mt-5 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {similar.map((p) => (
                  <PropertyCard key={p.id} property={p} />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky contact / price panel */}
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <div className="border hairline bg-blanc p-6">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-2xl text-encre">
                {formatPrice(property.price, property.transaction)}
              </span>
              {property.underOffer && (
                <span className="plaque bg-encre px-2 py-1 text-[0.65rem] uppercase tracking-wider text-blanc">
                  Sous offre
                </span>
              )}
            </div>
            {property.transaction === "achat" && (
              <p className="mt-1 text-xs text-encre-soft">
                Soit {Math.round(property.price / property.surface).toLocaleString("fr-FR")} €/m²
                — honoraires d&apos;agence inclus
              </p>
            )}

            {agency && (
              <div className="mt-5 border-t hairline pt-5">
                <p className="text-xs uppercase tracking-wide text-encre-soft">
                  Suivi par
                </p>
                <p className="mt-1 font-display text-base text-encre">{agency.name}</p>
                <a
                  href={`tel:${agency.phone.replace(/\s/g, "")}`}
                  className="mt-2 flex items-center gap-2 text-sm text-cuivre hover:text-cuivre-light"
                >
                  <Phone size={15} /> {agency.phone}
                </a>
              </div>
            )}

            <div className="mt-6 border-t hairline pt-6">
              <p className="mb-4 font-display text-base text-encre">
                Organiser une visite
              </p>
              <ContactForm context={`Bien ${property.reference} — ${property.title}`} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
