"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { arrondissements } from "@/lib/arrondissements";

export default function SearchBar() {
  const router = useRouter();
  const [transaction, setTransaction] = useState<"achat" | "location">("achat");
  const [type, setType] = useState("");
  const [arrondissement, setArrondissement] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("transaction", transaction);
    if (type) params.set("type", type);
    if (arrondissement) params.set("arrondissement", arrondissement);
    router.push(`/biens?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-3xl border border-blanc/15 bg-blanc/95 p-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)] backdrop-blur sm:p-2.5"
    >
      <div className="flex flex-wrap items-stretch gap-2">
        <div className="flex overflow-hidden border hairline">
          {(["achat", "location"] as const).map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setTransaction(t)}
              className={`px-4 py-3 text-sm font-medium transition-colors ${
                transaction === t
                  ? "bg-ardoise text-blanc"
                  : "bg-transparent text-encre-soft hover:bg-cuivre-pale"
              }`}
            >
              {t === "achat" ? "Acheter" : "Louer"}
            </button>
          ))}
        </div>

        <select
          value={arrondissement}
          onChange={(e) => setArrondissement(e.target.value)}
          className="min-w-[9rem] flex-1 border hairline bg-transparent px-3 py-3 text-sm text-encre outline-none"
        >
          <option value="">Tous les arrondissements</option>
          {arrondissements.map((a) => (
            <option key={a.number} value={a.number}>
              {a.postal} — {a.name}
            </option>
          ))}
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="min-w-[9rem] flex-1 border hairline bg-transparent px-3 py-3 text-sm text-encre outline-none"
        >
          <option value="">Tous les types</option>
          <option>Appartement</option>
          <option>Maison</option>
          <option>Loft</option>
          <option>Duplex</option>
          <option>Studio</option>
          <option>Hôtel particulier</option>
        </select>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 bg-cuivre px-6 py-3 text-sm font-medium text-blanc transition-colors hover:bg-cuivre-light"
        >
          <Search size={16} strokeWidth={2} />
          Rechercher
        </button>
      </div>
    </form>
  );
}
