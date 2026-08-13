import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Mentions légales",
};

export default function MentionsLegalesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <SectionHeading eyebrow="Informations légales" title="Mentions légales" />
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-encre-soft">
        <p>
          ImmosParis SAS au capital de 50 000 € — RCS Paris 512 345 678 — Siège social :
          14 rue de Vaugirard, 75006 Paris. Carte professionnelle « Transactions sur
          immeubles et fonds de commerce » n°75-2005-0142 délivrée par la Préfecture de
          Paris. Garantie financière apportée par la CEGC, 16 rue Hoche, 92923
          Courbevoie.
        </p>
        <p>
          Directeur de la publication : le gérant de ImmosParis SAS. Hébergement : ce
          site est un projet de démonstration et n&apos;est pas hébergé en production.
        </p>
        <p>
          Les données transmises via les formulaires de ce site sont utilisées
          exclusivement pour traiter votre demande et ne sont jamais cédées à des tiers.
          Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de
          rectification et de suppression de vos données en écrivant à
          contact@immosparis.fr.
        </p>
      </div>
    </div>
  );
}
