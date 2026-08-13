import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Users } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { agencies } from "@/lib/agencies";
import { getArrondissement } from "@/lib/arrondissements";

export const metadata: Metadata = {
  title: "Nos agences à Paris",
  description:
    "Retrouvez les agences ImmosParis dans les quartiers de Luxembourg, Marais, Trocadéro, Montmartre, Bastille et Montparnasse.",
};

export default function AgencesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
      <SectionHeading
        eyebrow="Notre réseau"
        title="Six agences, une lecture fine de chaque quartier"
        description="Chaque agence ImmosParis est tenue par des négociateurs installés depuis plusieurs années dans leur secteur  ils connaissent vos rues mieux que quiconque."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {agencies.map((a) => {
          const arr = getArrondissement(a.arrondissement);
          return (
            <div key={a.id} className="flex flex-col border hairline bg-blanc p-6">
              <span className="plaque w-fit bg-ardoise px-2.5 py-1 text-xs text-blanc">
                {arr.postal}
              </span>
              <h3 className="mt-4 font-display text-xl text-encre">{a.name}</h3>
              <p className="text-sm text-encre-soft">{arr.name}</p>

              <ul className="mt-5 space-y-2.5 text-sm text-encre-soft">
                <li className="flex items-start gap-2.5">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-cuivre" /> {a.address}
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone size={15} className="shrink-0 text-cuivre" />
                  <a href={`tel:${a.phone.replace(/\s/g, "")}`} className="hover:text-cuivre">
                    {a.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail size={15} className="shrink-0 text-cuivre" />
                  <a href={`mailto:${a.email}`} className="hover:text-cuivre">
                    {a.email}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock size={15} className="shrink-0 text-cuivre" /> {a.hours}
                </li>
                <li className="flex items-center gap-2.5">
                  <Users size={15} className="shrink-0 text-cuivre" /> {a.agentCount} négociateurs
                </li>
              </ul>

              <Link
                href={`/biens?arrondissement=${a.arrondissement}`}
                className="mt-6 text-sm font-medium text-cuivre hover:text-cuivre-light"
              >
                Voir les biens du secteur →
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
