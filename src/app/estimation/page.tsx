import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import EstimationForm from "@/components/EstimationForm";

export const metadata: Metadata = {
  title: "Estimation immobilière offerte",
  description:
    "Obtenez une estimation gratuite et argumentée de votre bien parisien sous 48 heures, réalisée par un négociateur de votre arrondissement.",
};

const reasons = [
  "Analyse des ventes réalisées dans votre rue ces 12 derniers mois",
  "Visite sur place par un négociateur du secteur",
  "Rapport détaillé remis sous 48 heures, sans engagement",
];

export default function EstimationPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
      <SectionHeading
        eyebrow="Estimation offerte"
        title="Quelle est la valeur réelle de votre bien ?"
        description="Trois minutes suffisent pour transmettre votre demande à l'agence ImmosParis de votre arrondissement."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <ul className="space-y-4">
            {reasons.map((r) => (
              <li key={r} className="flex items-start gap-3 text-sm text-encre-soft">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-cuivre" />
                {r}
              </li>
            ))}
          </ul>
          <blockquote className="mt-10 border-l-2 border-cuivre pl-5">
            <p className="font-display text-lg italic leading-snug text-encre">
              « L&apos;estimation reçue correspondait exactement au prix de vente final,
              trois semaines plus tard. »
            </p>
            <cite className="mt-3 block text-xs not-italic text-encre-soft">
              — Camille R., vendeuse, 11e arrondissement
            </cite>
          </blockquote>
        </div>

        <EstimationForm />
      </div>
    </div>
  );
}
