"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/properties";
import { arrondissements } from "@/lib/arrondissements";
import type { Property, PropertyType, Transaction } from "@/types";

const types: PropertyType[] = [
  "Appartement",
  "Maison",
  "Loft",
  "Duplex",
  "Studio",
  "Hôtel particulier",
];

type SortKey = "recent" | "price-asc" | "price-desc" | "surface-desc";

export default function PropertyFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [transaction, setTransaction] = useState<Transaction | "">(
    (searchParams.get("transaction") as Transaction) || ""
  );
  const [arrondissement, setArrondissement] = useState(
    searchParams.get("arrondissement") || ""
  );
  const [type, setType] = useState(searchParams.get("type") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [minRooms, setMinRooms] = useState(searchParams.get("minRooms") || "");
  const [sort, setSort] = useState<SortKey>("recent");
  const [mobileOpen, setMobileOpen] = useState(false);

  const filtered = useMemo(() => {
    let list: Property[] = properties;

    if (transaction) list = list.filter((p) => p.transaction === transaction);
    if (arrondissement)
      list = list.filter((p) => p.arrondissement === Number(arrondissement));
    if (type) list = list.filter((p) => p.type === type);
    if (maxPrice) list = list.filter((p) => p.price <= Number(maxPrice));
    if (minRooms) list = list.filter((p) => p.rooms >= Number(minRooms));

    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "surface-desc":
        sorted.sort((a, b) => b.surface - a.surface);
        break;
      default:
        sorted.sort((a, b) => Number(b.new) - Number(a.new));
    }
    return sorted;
  }, [transaction, arrondissement, type, maxPrice, minRooms, sort]);

  function applyToUrl(next: Partial<Record<string, string>>) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(next).forEach(([k, v]) => {
      if (v) params.set(k, v);
      else params.delete(k);
    });
    router.replace(`/biens?${params.toString()}`, { scroll: false });
  }

  function resetFilters() {
    setTransaction("");
    setArrondissement("");
    setType("");
    setMaxPrice("");
    setMinRooms("");
    router.replace("/biens", { scroll: false });
  }

  const activeCount = [transaction, arrondissement, type, maxPrice, minRooms].filter(
    Boolean
  ).length;

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-encre-soft">
          Transaction
        </p>
        <div className="flex overflow-hidden border hairline">
          {(["achat", "location"] as const).map((t) => (
            <button
              key={t}
              onClick={() => {
                const v = transaction === t ? "" : t;
                setTransaction(v);
                applyToUrl({ transaction: v });
              }}
              className={`flex-1 px-3 py-2.5 text-sm transition-colors ${
                transaction === t
                  ? "bg-ardoise text-blanc"
                  : "text-encre-soft hover:bg-cuivre-pale"
              }`}
            >
              {t === "achat" ? "Acheter" : "Louer"}
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <span className="mb-2 block text-xs font-medium uppercase tracking-wide text-encre-soft">
          Arrondissement
        </span>
        <select
          value={arrondissement}
          onChange={(e) => {
            setArrondissement(e.target.value);
            applyToUrl({ arrondissement: e.target.value });
          }}
          className="w-full border hairline bg-blanc px-3 py-2.5 text-sm text-encre outline-none"
        >
          <option value="">Tous</option>
          {arrondissements.map((a) => (
            <option key={a.number} value={a.number}>
              {a.postal} — {a.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block text-xs font-medium uppercase tracking-wide text-encre-soft">
          Type de bien
        </span>
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            applyToUrl({ type: e.target.value });
          }}
          className="w-full border hairline bg-blanc px-3 py-2.5 text-sm text-encre outline-none"
        >
          <option value="">Tous</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block text-xs font-medium uppercase tracking-wide text-encre-soft">
          Budget maximum
        </span>
        <select
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(e.target.value);
            applyToUrl({ maxPrice: e.target.value });
          }}
          className="w-full border hairline bg-blanc px-3 py-2.5 text-sm text-encre outline-none"
        >
          <option value="">Indifférent</option>
          <option value="1000">1 000 €</option>
          <option value="2000">2 000 €</option>
          <option value="500000">500 000 €</option>
          <option value="1000000">1 000 000 €</option>
          <option value="2000000">2 000 000 €</option>
          <option value="7000000">7 000 000 €</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block text-xs font-medium uppercase tracking-wide text-encre-soft">
          Pièces minimum
        </span>
        <select
          value={minRooms}
          onChange={(e) => {
            setMinRooms(e.target.value);
            applyToUrl({ minRooms: e.target.value });
          }}
          className="w-full border hairline bg-blanc px-3 py-2.5 text-sm text-encre outline-none"
        >
          <option value="">Indifférent</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
          <option value="5">5+</option>
        </select>
      </label>

      {activeCount > 0 && (
        <button
          onClick={resetFilters}
          className="flex w-full items-center justify-center gap-2 border hairline py-2.5 text-sm text-encre-soft hover:bg-cuivre-pale"
        >
          <X size={14} /> Réinitialiser les filtres
        </button>
      )}
    </div>
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-encre-soft">
          <span className="font-medium text-encre">{filtered.length}</span> bien
          {filtered.length > 1 ? "s" : ""} correspondant{filtered.length > 1 ? "s" : ""}
        </p>

        <div className="flex items-center gap-3">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="border hairline bg-blanc px-3 py-2 text-sm text-encre outline-none"
          >
            <option value="recent">Les plus récents</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="surface-desc">Plus grande surface</option>
          </select>

          <button
            onClick={() => setMobileOpen(true)}
            className="flex items-center gap-2 border hairline bg-blanc px-3 py-2 text-sm text-encre lg:hidden"
          >
            <SlidersHorizontal size={15} /> Filtres
            {activeCount > 0 && (
              <span className="rounded-full bg-cuivre px-1.5 text-xs text-blanc">
                {activeCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 border hairline bg-blanc p-6">
            {filterPanel}
          </div>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className="border hairline bg-blanc px-6 py-16 text-center">
              <p className="font-display text-xl text-encre">Aucun bien ne correspond</p>
              <p className="mt-2 text-sm text-encre-soft">
                Essayez d&apos;élargir votre recherche ou de réinitialiser les filtres.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 inline-flex items-center gap-2 bg-ardoise px-5 py-2.5 text-sm font-medium text-blanc hover:bg-cuivre"
              >
                Réinitialiser
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Fermer les filtres"
            className="absolute inset-0 bg-encre/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 w-full max-w-sm overflow-y-auto bg-pierre p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-display text-lg text-encre">Filtres</span>
              <button onClick={() => setMobileOpen(false)} aria-label="Fermer">
                <X size={22} />
              </button>
            </div>
            {filterPanel}
            <button
              onClick={() => setMobileOpen(false)}
              className="mt-6 w-full bg-cuivre py-3 text-sm font-medium text-blanc"
            >
              Voir {filtered.length} bien{filtered.length > 1 ? "s" : ""}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
