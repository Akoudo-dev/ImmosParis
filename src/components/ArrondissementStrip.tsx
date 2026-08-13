import Link from "next/link";
import { arrondissements } from "@/lib/arrondissements";

export default function ArrondissementStrip() {
  return (
    <div className="border-y hairline">
      <div className="scrollbar-none flex overflow-x-auto">
        {arrondissements.map((a) => (
          <Link
            key={a.number}
            href={`/biens?arrondissement=${a.number}`}
            className="group flex min-w-[168px] shrink-0 flex-col gap-3 border-r hairline px-5 py-6 transition-colors hover:bg-ardoise last:border-r-0"
          >
            <span className="plaque text-3xl font-medium text-cuivre transition-colors group-hover:text-cuivre-light">
              {String(a.number).padStart(2, "0")}
            </span>
            <span>
              <span className="block font-display text-base text-encre transition-colors group-hover:text-blanc">
                {a.name}
              </span>
              <span className="mt-0.5 block text-xs text-encre-soft transition-colors group-hover:text-pierre/70">
                {a.tagline}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
